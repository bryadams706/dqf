// ============================================================================
// File: rtl/z2_datapath_ip_tb.v
// Self-Checking Verilog-2005 Verification Testbench for rtl/z2_datapath_ip.v
//
// Usage (Icarus Verilog):
//   iverilog -g2005 -o z2_sim rtl/z2_datapath_ip.v rtl/z2_datapath_ip_tb.v
//   vvp z2_sim
//
// Usage (Yosys Open-Source Synthesis Check — Verifies 0 Multipliers):
//   yosys -p "read_verilog rtl/z2_datapath_ip.v; synth; stat"
// ============================================================================

`timescale 1ns / 1ps

module z2_datapath_ip_tb;
    // ---- 1. Reversible OP0..OP7 Contraction & Replay DUT ----
    reg                replay_en;
    reg         [2:0]  op_in;
    reg  signed [31:0] a_in, b_in;
    wire        [2:0]  op_out;
    wire signed [31:0] a_out, b_out;

    z2_op_codec_stage #(.WIDTH(32)) u_codec (
        .replay_en(replay_en),
        .op_in(op_in),
        .a_in(a_in),
        .b_in(b_in),
        .op_out(op_out),
        .a_out(a_out),
        .b_out(b_out)
    );

    // ---- 2. Pell Unit Rotor *(3, +-2) DUT ----
    reg                dir_pos;
    reg  signed [63:0] r_a_in, r_b_in;
    wire signed [63:0] r_a_out, r_b_out;

    z2_pell_unit_step #(.WIDTH(64)) u_rotor (
        .dir_pos(dir_pos),
        .a_in(r_a_in),
        .b_in(r_b_in),
        .a_out(r_a_out),
        .b_out(r_b_out)
    );

    // ---- 3. 24-Bit Bounded 8-Tap FIR & 135-Deg Watchdog DUT ----
    reg                clk, rst_n, sample_en, hop_unanchored, hop_anchor_clr;
    reg  signed [7:0]  x_in;
    wire signed [23:0] dc_a, dc_b;
    wire               watchdog_135_trip;

    bounded_fir8_z2 u_fir (
        .clk(clk),
        .rst_n(rst_n),
        .sample_en(sample_en),
        .hop_unanchored(hop_unanchored),
        .hop_anchor_clr(hop_anchor_clr),
        .x_in(x_in),
        .dc_a(dc_a),
        .dc_b(dc_b),
        .watchdog_135_trip(watchdog_135_trip)
    );

    // ---- 4. 48-Bit FermatECC16 Encoder & Single-Bit Healer DUT ----
    reg  [47:0] frame_rx;
    wire [15:0] calc_tag_out;
    wire [47:0] frame_healed;
    wire [15:0] syndrome_out;
    wire [5:0]  err_bit_idx;
    wire        single_err_fixed;
    wire        uncorrectable_err;

    fermat_ecc16_48b u_ecc (
        .frame_rx(frame_rx),
        .calc_tag_out(calc_tag_out),
        .frame_healed(frame_healed),
        .syndrome_out(syndrome_out),
        .err_bit_idx(err_bit_idx),
        .single_err_fixed(single_err_fixed),
        .uncorrectable_err(uncorrectable_err)
    );

    reg [2:0] tape [0:63];
    integer   steps, k, bit_i, failures;
    reg [47:0] clean_frame;

    always #5 clk = ~clk;

    initial begin
        clk = 1'b0; rst_n = 1'b0; sample_en = 1'b0;
        hop_unanchored = 1'b0; hop_anchor_clr = 1'b0; x_in = 8'sd0;
        replay_en = 1'b0; op_in = 3'd0; a_in = 32'sd0; b_in = 32'sd0;
        dir_pos = 1'b1; r_a_in = 64'sd15; r_b_in = 64'sd8;
        frame_rx = 48'd0;
        failures = 0;

        // Test 1: Contract (-14, 12) -> (0, 0) and replay tape back to (-14, 12)
        a_in = -32'sd14; b_in = 32'sd12; replay_en = 1'b0; steps = 0;
        while ((a_in != 32'sd0 || b_in != 32'sd0) && steps < 48) begin
            #1;
            tape[steps] = op_out;
            a_in = a_out;
            b_in = b_out;
            steps = steps + 1;
        end
        replay_en = 1'b1;
        for (k = steps - 1; k >= 0; k = k - 1) begin
            op_in = tape[k];
            #1;
            a_in = a_out;
            b_in = b_out;
        end
        if (a_in !== -32'sd14 || b_in !== 32'sd12) begin
            $display("[FAIL] Test 1 OP0..OP7 replay mismatch: got (%0d, %0d)", a_in, b_in);
            failures = failures + 1;
        end

        // Test 2: 8 forward + 8 reverse Pell unit steps from (15, 8) -> 0-bit drift
        r_a_in = 64'sd15; r_b_in = 64'sd8; dir_pos = 1'b1;
        for (k = 0; k < 8; k = k + 1) begin #1; r_a_in = r_a_out; r_b_in = r_b_out; end
        dir_pos = 1'b0;
        for (k = 0; k < 8; k = k + 1) begin #1; r_a_in = r_a_out; r_b_in = r_b_out; end
        if (r_a_in !== 64'sd15 || r_b_in !== 64'sd8) begin
            $display("[FAIL] Test 2 Pell rotor 16-step replay drift: got (%0d, %0d)", r_a_in, r_b_in);
            failures = failures + 1;
        end

        // Test 3: Worst-case alternating (+-20) 8-tap FIR bound & 135-deg 3-hop watchdog
        #10 rst_n = 1'b1;
        for (k = 0; k < 8; k = k + 1) begin
            @(negedge clk);
            sample_en = 1'b1;
            hop_unanchored = (k < 3);
            x_in = ((k & 1) == 0) ? -8'sd20 : 8'sd20; // oldest=-20 .. newest=+20
            @(posedge clk);
        end
        #2 sample_en = 1'b0;
        if (dc_a !== 24'sd4497540 || dc_b !== -24'sd3180240 || !watchdog_135_trip) begin
            $display("[FAIL] Test 3 BoundedFIR8 mismatch: dc=(%0d, %0d) wd=%b", dc_a, dc_b, watchdog_135_trip);
            failures = failures + 1;
        end

        // Test 4: Exhaustive 48/48 single-bit fault injection & repair on payload {0x44, 15, 8}
        frame_rx = {16'h0000, 8'h44, 12'd15, 12'd8};
        #1 clean_frame = {calc_tag_out, 8'h44, 12'd15, 12'd8};
        for (bit_i = 0; bit_i < 48; bit_i = bit_i + 1) begin
            frame_rx = clean_frame ^ (48'd1 << (47 - bit_i));
            #1;
            if (!single_err_fixed || frame_healed !== clean_frame || err_bit_idx !== bit_i[5:0]) begin
                $display("[FAIL] Test 4 FermatECC16 failed on bit %0d", bit_i);
                failures = failures + 1;
            end
        end

        if (failures == 0)
            $display("[PASS] z2_datapath_ip_tb: OP0..OP7 replay, Pell rotor, int24 FIR (4497540, -3180240), and 48/48 ECC verified.");
        else
            $display("[FAIL] z2_datapath_ip_tb: %0d failure(s).", failures);
        $finish;
    end
endmodule
