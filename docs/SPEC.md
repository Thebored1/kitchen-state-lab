# Functional specification

Written in December 2026 from the finished demo. This describes current behaviour; it is not an original design document.

## Simulation

- Runs for 60 one-minute steps and is deterministic: the same settings give the same result.
- Orders arrive at a constant rate, in addition to a starting queue.
- Grill and Fryer can work in parallel. Assembly starts when both are finished; Packaging follows Assembly.
- Every fourth order is expedited. Customized orders need more work at each station.

| Input | Range |
|---|---|
| Incoming orders | 10–80 per hour |
| Starting queue | 0–30 orders |
| Staff per station | 0–4 |
| Coordination | 20–100% |
| Customized orders | 0–100% |
| Stock disruption, minutes 20–39 | 0–100% |
| Sequencing | FIFO, expedited first, or dynamic |

Capacity per station, per minute = staff × coordination factor × stock factor.

- Coordination factor: `0.75 + 0.25c` for Grill and Fryer; `0.40 + 0.60c` for Assembly and Packaging, where `c` is coordination from 0 to 1.
- Stock factor: `1 − disruption` during the disruption, otherwise 1. It does not apply to Packaging.

## State rules

| Rule | Uses | Output |
|---|---|---|
| Observable activity | Order rate per staff member, starting queue | Normal, High load |
| Station utilization | Highest utilization over the last 10 minutes | Normal, Busy (65%+), High strain (88%+) |
| Fixed dependencies | Current station queues | Flowing, Upstream constrained, Downstream blocked (queue of 8+) |
| Multi-variable heuristic | Load, coordination, customization, disruption, trend | Normal, Constrained (>47), High strain (>76) |

The displayed workflow condition is another hand-written rule, based on queue size and growth. It is a reference label, not ground truth.

## Output

Users can compare a run with a saved reference and export a CSV. The CSV states that its data is simulated.
