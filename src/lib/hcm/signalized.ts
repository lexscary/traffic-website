/**
 * Webster's Method for Signal Timing
 * 
 * References:
 * - Webster, F.V. (1958). Traffic Signal Settings. Road Research Technical Paper No. 39.
 * - Roess, R. P., Prassas, E. S., & McShane, W. R. (2010). Traffic Engineering (4th ed.).
 */

export interface SignalInput {
    phases: {
        flow: number; // v (veh/hr)
        saturationFlow: number; // s (veh/hr)
        lostTime: number; // l (sec)
    }[];
    yellowTime: number; // Y (sec)
    allRedTime: number; // AR (sec)
}

export interface SignalOutput {
    cycleLength: number; // C_opt (sec)
    totalLostTime: number; // L (sec)
    criticalY: number; // Y_c (sum of v/s ratios)
    greenTimes: number[]; // g_i (sec)
}

export function calculateWebster(input: SignalInput): SignalOutput {
    // 1. Calculate Critical Flow Ratios (y_i = v/s)
    // Assuming each phase in the input is a critical phase for simplicity in this v1
    // In a full implementation, we would group by ring/barrier to find critical path.
    const y_values = input.phases.map(p => p.flow / p.saturationFlow);
    const Y_c = y_values.reduce((a, b) => a + b, 0);

    // 2. Calculate Total Lost Time (L)
    // L = sum(l_i) + R (all-red) - usually l_i includes start-up lost time + clearance lost time
    // Simplified: L = sum(lostTime per phase)
    const L = input.phases.reduce((a, b) => a + b.lostTime, 0);

    // 3. Optimal Cycle Length (C_opt)
    // C_opt = (1.5 * L + 5) / (1 - Y_c)
    let C_opt = (1.5 * L + 5) / (1 - Y_c);

    // Clamp Cycle Length (Min 45s, Max 180s usually)
    C_opt = Math.max(45, Math.min(180, C_opt));

    // 4. Effective Green Time Allocation
    // Total Effective Green (g_T) = C_opt - L
    const g_T = C_opt - L;

    // g_i = (y_i / Y_c) * g_T
    const greenTimes = y_values.map(y => (y / Y_c) * g_T);

    return {
        cycleLength: Math.round(C_opt),
        totalLostTime: L,
        criticalY: Y_c,
        greenTimes: greenTimes.map(g => Math.round(g * 10) / 10)
    };
}
