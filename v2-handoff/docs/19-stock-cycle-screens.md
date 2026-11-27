# 19. Stock (spare parts) cycle and screens, from the real v1 logic

Source: `v1-reference/three-lifecycles.md` part C and the v1 layouts. Cycle: **Price list -> Order -> Receive -> Stock on hand -> Used on a job**. The screens are drawn in `design/` (mobile ids 80-89, web ids 42-46) and the order is shown in `design/stock-cycle-flow.png`.

## 1. What v1 really does

| Step | v1 screen | Options | What it saves |
|---|---|---|---|
| Price list | Spare_Parts_Price | table code, item, price; **Update Price**, **Add New Spare Part**; buttons Stock, Order, Price History | `Spare_Parts_Prices/<code>` and a history line (history is stored in the wrong place, fault E.15) |
| Order | Spare_Parts_Order | rows part + quantity, **Add / Remove**, **Create Order**; buttons Price List, Stock, Order History | `Spare_Parts_Orders/SPODR.<ddMMyy>.<HHmm>` status Pending |
| Receive | order cards on the Stock screen (5 latest not completed) | **Arrived** (all to stock, Completed), **Partial** (dialog "Partial Arrival Confirmation": quantity per part, Confirm, Cancel), **Not Arrived** | status, history line, stock |
| Stock on hand | Spare_Parts_Stock | table code, item, quantity; **Add / Remove** edit mode with **Done**; buttons Parts Order, Price List | `Spare_Parts_Stock/<code>`; v1 Done saves to a place nothing reads (fault E.4) |
| Used on a job | Spare_Parts_Used (engineer) and Spare_Parts_Job (manager) | screens 63 and 64 | stock goes down by the difference; never below zero |

Who reaches Stock: Engineers (both), Manager, Admin, Owner. The screens have no role check, so everyone sees every button. There is no low-stock alert and no automatic reorder in v1.

## 2. Screens drawn

Mobile: 80 stock on hand with pending order cards, 81 stock edit mode, 82 price list, 83 add new spare part, 84 order parts, 85 receive (order cards), 86 Partial Arrival Confirmation dialog, 87 order history, 88 price history, 89 result of Arrived (stock increased).

Web: 42 stock with pending orders, 43 price list with the new part panel, 44 order parts, 45 receive with the partial dialog, 46 order history and price history.

## 3. v2 fixes shown in the screens (not v1 behaviour)

- Done on the stock edit screen changes the part's own stock (v1 fault E.4).
- Order and price history screens show their lines (v1 fault E.15).
- Order history gets a Confirmed On date.
- Low-stock alert and reorder suggestion are not drawn; they stay a v2 option (see `10-feature-lifecycles.md`).
