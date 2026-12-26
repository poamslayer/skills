---
name: cmmc-diagram-legend
description: Color legend for CMMC diagrams. Use when drawing or editing any diagram for CMMC or NIST SP 800-171 work, such as a network diagram, data flow diagram, or assessment boundary or scope diagram.
---

# CMMC diagram legend

Every CMMC diagram colors each asset by its CMMC asset category, using this legend.

| Category | Color | Fill | Border |
| --- | --- | --- | --- |
| CUI Asset | Purple | `#e1d5e7` | `#9673a6` |
| Contractor Risk Managed Asset (CRMA) | Green | `#d5e8d4` | `#82b366` |
| Security Protection Asset (SPA) | Blue | `#dae8fc` | `#6c8ebf` |
| Specialized Asset | Orange | `#ffe6cc` | `#d79b00` |
| Out-of-Scope Asset | Grey | `#f5f5f5` | `#666666` |

In a draw.io style string, a CUI asset is `fillColor=#e1d5e7;strokeColor=#9673a6;`.

## Steps

1. Assign every asset on the diagram to one category from the legend.
2. Color each asset shape with its category's fill and border.
3. Place a legend box on the diagram showing all five categories and their colors.
4. Draw the diagram with the draw.io tool available in the session: the draw.io MCP server's `create_diagram` tool, or the `drawio` skill.

For full CMMC Level 2 network and assessment boundary layout, edge conventions, and firewall config parsing, use [cmmc-boundary-diagram](../cmmc-boundary-diagram/SKILL.md).

Done when every asset shape carries its category's colors and the legend box is on the diagram.
