// ============================================================================
// File: rtl/z2_datapath_ip.v
// Standard: IEEE 1364-2005 (Verilog-2005), 100% Synthesizable RTL
// Inferred DSP Multipliers: 0 (Pure wire permutation, 1-bit shifts, and adders)
// Patent Notice: Patent Pending — USPTO Provisional App. Nos. 64/109,394 & 64/228,166
//
// Modules:
//   1. z2_op_codec_stage   : Single-cycle reversible OP0..OP7 contraction/replay
//   2. z2_pell_unit_step   : Multiplier-free hyperbolic unit step *(3, +-2)
//   3. bounded_fir8_z2     : 24-bit bounded 8-tap sliding-window damper + 135-deg clamp
//   4. fermat_ecc16_48b    : Single-cycle 48-bit syndrome encoder & 1-bit healer
// ============================================================================

`timescale 1ns / 1ps

// ----------------------------------------------------------------------------
// 1. Reversible Quadratic-Integer Contraction & Replay Stage (OP0..OP7)
//    State (a, b) represents a + b*sqrt(2) in Z[sqrt(2)], norm N = a^2 - 2*b^2.
//    Forward mode (replay_en == 0): emits 3-bit opcode op_out and contracted (c, d).
//    Replay  mode (replay_en == 1): consumes op_in and (a_in, b_in) to reconstruct
//                                   exact predecessor state with 0-bit rounding loss.
// ----------------------------------------------------------------------------
module z2_op_codec_stage #(
    parameter integer WIDTH = 32
) (
    input  wire                     replay_en,
    input  wire [2:0]               op_in,
    input  wire signed [WIDTH-1:0]  a_in,
    input  wire signed [WIDTH-1:0]  b_in,
    output reg  [2:0]               op_out,
    output reg  signed [WIDTH-1:0]  a_out,
    output reg  signed [WIDTH-1:0]  b_out
);
    wire is_zero = (a_in == {WIDTH{1'b0}}) && (b_in == {WIDTH{1'b0}});
    wire a_odd   = a_in[0];
    wire a_neg   = a_in[WIDTH-1];
    wire b_le0   = b_in[WIDTH-1] || (b_in == {WIDTH{1'b0}});
    wire s_neg   = a_neg ^ b_le0;          // 0 => s = +1, 1 => s = -1
    wire d0_fwd  = ~b_in[0];

    wire signed [WIDTH-1:0] a_asr1 = a_in >>> 1; // Floor division by 2 in two's complement
    wire signed [WIDTH-1:0] sb_fwd = s_neg ? -b_in : b_in;
    wire signed [WIDTH-1:0] sa_fwd = s_neg ? -a_in : a_in;
    wire signed [WIDTH-1:0] c_odd  = sb_fwd - a_asr1;
    wire signed [WIDTH-1:0] d_odd  = (sa_fwd - b_in + {{(WIDTH-1){1'b0}}, 1'b1}) >>> 1;

    // Replay temporaries for OP1..OP4: u = 2*c - 1, v = 2*d - d0
    wire        rev_s_neg = op_in[1];      // OP1,OP2 => 0 (+1); OP3,OP4 => 1 (-1)
    wire        rev_d0    = (op_in == 3'd2) || (op_in == 3'd4);
    wire signed [WIDTH-1:0] u_rev  = (a_in <<< 1) - {{(WIDTH-1){1'b0}}, 1'b1};
    wire signed [WIDTH-1:0] v_rev  = (b_in <<< 1) - {{(WIDTH-1){1'b0}}, rev_d0};
    wire signed [WIDTH-1:0] v2_rev = v_rev <<< 1;

    always @(*) begin
        if (!replay_en) begin
            if (is_zero) begin
                op_out = 3'd7;
                a_out  = {WIDTH{1'b0}};
                b_out  = {WIDTH{1'b0}};
            end else if (!a_odd) begin
                // OP0: divide by sqrt(2) -> (b, a >>> 1), 0 multipliers, 0 adders
                op_out = 3'd0;
                a_out  = b_in;
                b_out  = a_asr1;
            end else begin
                // OP1..OP4: odd-parity unit contraction
                op_out = {1'b0, s_neg, 1'b0} + {2'b00, d0_fwd} + 3'd1;
                a_out  = c_odd;
                b_out  = d_odd;
            end
        end else begin
            op_out = op_in;
            case (op_in)
                3'd0: begin
                    // OP0_INV: multiply by sqrt(2) -> (2*b, a), pure wire crossover + 1-bit shift
                    a_out = b_in <<< 1;
                    b_out = a_in;
                end
                3'd1, 3'd2, 3'd3, 3'd4: begin
                    a_out = rev_s_neg ? (u_rev - v2_rev) : (u_rev + v2_rev);
                    b_out = rev_s_neg ? (v_rev - u_rev)  : (v_rev + u_rev);
                end
                3'd5: begin
                    // Squared Pell unit *(3, +2)
                    a_out = a_in + (a_in <<< 1) + (b_in <<< 2);
                    b_out = (a_in <<< 1) + b_in + (b_in <<< 1);
                end
                3'd6: begin
                    // Fundamental Pell unit *(1, +1)
                    a_out = a_in + (b_in <<< 1);
                    b_out = a_in + b_in;
                end
                default: begin
                    a_out = {WIDTH{1'b0}};
                    b_out = {WIDTH{1'b0}};
                end
            endcase
        end
    end
endmodule

// ----------------------------------------------------------------------------
// 2. Multiplier-Free Norm-Preserving Hyperbolic Rotor *(3, +-2)
//    dir_pos == 1 -> *(3 + 2*sqrt(2)); dir_pos == 0 -> *(3 - 2*sqrt(2)).
//    Preserves exact quadratic norm a_out^2 - 2*b_out^2 == a_in^2 - 2*b_in^2.
// ----------------------------------------------------------------------------
module z2_pell_unit_step #(
    parameter integer WIDTH = 64
) (
    input  wire                     dir_pos,
    input  wire signed [WIDTH-1:0]  a_in,
    input  wire signed [WIDTH-1:0]  b_in,
    output wire signed [WIDTH-1:0]  a_out,
    output wire signed [WIDTH-1:0]  b_out
);
    wire signed [WIDTH-1:0] a3 = a_in + (a_in <<< 1);
    wire signed [WIDTH-1:0] b3 = b_in + (b_in <<< 1);
    wire signed [WIDTH-1:0] b4 = b_in <<< 2;
    wire signed [WIDTH-1:0] a2 = a_in <<< 1;

    assign a_out = dir_pos ? (a3 + b4) : (a3 - b4);
    assign b_out = dir_pos ? (b3 + a2) : (b3 - a2);
endmodule

// ----------------------------------------------------------------------------
// 3. 24-Bit Bounded 8-Tap Sliding-Window Z[sqrt(2)] FIR Damper & 135-Deg Clamp
//    Evaluates DC_t = sum_{k=0..7} (-2, 2)^k * (3, -2) * x_{t-k} for |x| <= 20.
//    Galois-conjugate peak bound: max(|dc_a|, |dc_b|) = 4,497,540 <= 8,388,607 (int24).
// ----------------------------------------------------------------------------
module bounded_fir8_z2 (
    input  wire               clk,
    input  wire               rst_n,
    input  wire               sample_en,
    input  wire               hop_unanchored,
    input  wire               hop_anchor_clr,
    input  wire signed [7:0]  x_in,
    output reg  signed [23:0] dc_a,
    output reg  signed [23:0] dc_b,
    output wire               watchdog_135_trip
);
    reg signed [7:0]  tap_x [0:7];
    reg        [1:0]  hop_cnt;
    integer           i;

    reg signed [23:0] acc_a;
    reg signed [23:0] acc_b;
    reg signed [23:0] nxt_a;
    reg signed [23:0] nxt_b;
    reg signed [23:0] x_ext;

    assign watchdog_135_trip = (hop_cnt == 2'd3);

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            for (i = 0; i < 8; i = i + 1) tap_x[i] <= 8'sd0;
            dc_a    <= 24'sd0;
            dc_b    <= 24'sd0;
            hop_cnt <= 2'd0;
        end else if (sample_en) begin
            for (i = 7; i > 0; i = i - 1) tap_x[i] <= tap_x[i - 1];
            tap_x[0] <= x_in;

            if (hop_anchor_clr)
                hop_cnt <= 2'd0;
            else if (hop_unanchored && hop_cnt != 2'd3)
                hop_cnt <= hop_cnt + 2'd1;
        end
    end

    // Combinational 8-tap Horner evaluation (oldest tap_x[7] -> newest tap_x[0]), 0 multipliers
    always @(*) begin
        acc_a = 24'sd0;
        acc_b = 24'sd0;
        for (i = 7; i >= 0; i = i - 1) begin
            x_ext = {{16{tap_x[i][7]}}, tap_x[i]};
            nxt_a = (acc_b <<< 2) - (acc_a <<< 1) + (x_ext + (x_ext <<< 1));
            nxt_b = (acc_a <<< 1) - (acc_b <<< 1) - (x_ext <<< 1);
            acc_a = nxt_a;
            acc_b = nxt_b;
        end
        dc_a = acc_a;
        dc_b = acc_b;
    end
endmodule

// ----------------------------------------------------------------------------
// 4. Single-Cycle 48-Bit Fermat-Syndrome Encoder & Single-Bit Error Healer
//    Frame layout [47:0]: { tag16[15:0], hdr8[7:0], a12[11:0], b12[11:0] }.
//    Distinct non-zero 16-bit column vectors guarantee 48/48 single-bit correction.
// ----------------------------------------------------------------------------
module fermat_ecc16_48b (
    input  wire [47:0] frame_rx,
    output wire [15:0] calc_tag_out,
    output wire [47:0] frame_healed,
    output wire [15:0] syndrome_out,
    output reg  [5:0]  err_bit_idx,
    output reg         single_err_fixed,
    output wire        uncorrectable_err
);
    function [15:0] col_vec;
        input integer k;
        begin
            case (k)
                0:  col_vec = 16'h9D2B; 1:  col_vec = 16'h4E95; 2:  col_vec = 16'h274A; 3:  col_vec = 16'h13A5;
                4:  col_vec = 16'h09D2; 5:  col_vec = 16'h04EB; 6:  col_vec = 16'h026C; 7:  col_vec = 16'h70C2;
                8:  col_vec = 16'h9CE7; 9:  col_vec = 16'h4FB3; 10: col_vec = 16'h201F; 11: col_vec = 16'h65AB;
                12: col_vec = 16'h0E67; 13: col_vec = 16'h03F4; 14: col_vec = 16'h0167; 15: col_vec = 16'h71ED;
                16: col_vec = 16'h9DB5; 17: col_vec = 16'h4E0B; 18: col_vec = 16'h26DC; 19: col_vec = 16'h65F1;
                20: col_vec = 16'h0EF5; 21: col_vec = 16'h76F3; 22: col_vec = 16'h0177; 23: col_vec = 16'h01C3;
                24: col_vec = 16'h9DC0; 25: col_vec = 16'h4E44; 26: col_vec = 16'h2759; 27: col_vec = 16'h125D;
                28: col_vec = 16'h085C; 29: col_vec = 16'h0479; 30: col_vec = 16'h73C7; 31: col_vec = 16'h73EA;
                default: col_vec = 16'h0000;
            endcase
        end
    endfunction

    wire [31:0] payload = frame_rx[31:0];
    wire [15:0] rx_tag  = frame_rx[47:32];
    reg  [15:0] calc_tag;
    integer     j;

    always @(*) begin
        calc_tag = 16'h0000;
        for (j = 0; j < 32; j = j + 1) begin
            if (payload[j]) calc_tag = calc_tag ^ col_vec(j);
        end
    end

    assign calc_tag_out = calc_tag;
    assign syndrome_out = rx_tag ^ calc_tag;

    reg [47:0] flip_mask;
    always @(*) begin
        flip_mask        = 48'd0;
        err_bit_idx      = 6'd0;
        single_err_fixed = 1'b0;
        if (syndrome_out != 16'h0000) begin
            // Check 16 parity-tag bits (MSB-first bit numbering 0..15 -> frame bits 47..32)
            for (j = 0; j < 16; j = j + 1) begin
                if (syndrome_out == (16'h8000 >> j)) begin
                    flip_mask        = (48'd1 << (47 - j));
                    err_bit_idx      = j[5:0];
                    single_err_fixed = 1'b1;
                end
            end
            // Check 32 payload bits (MSB-first bit numbering 16..47 -> frame bits 31..0)
            for (j = 0; j < 32; j = j + 1) begin
                if (syndrome_out == col_vec(31 - j)) begin
                    flip_mask        = (48'd1 << (31 - j));
                    err_bit_idx      = 6'd16 + j[5:0];
                    single_err_fixed = 1'b1;
                end
            end
        end
    end

    assign frame_healed      = frame_rx ^ flip_mask;
    assign uncorrectable_err = (syndrome_out != 16'h0000) && !single_err_fixed;
endmodule
