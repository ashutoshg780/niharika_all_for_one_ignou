# Data model (Firestore and Storage), read from the code

Every field below was taken from a write in the code. All amounts and counts are stored as **text** unless said otherwise. Dates are text, not timestamps, except where marked.

## 1. Collections

### `Users` (document id = `+91<mobile>`)
| Field | Written by | Notes |
|---|---|---|
| fullName | Sign up | |
| phoneNumber | Sign up | with +91 |
| password | Sign up, Forgot password | **plain text** |
| role | Sign up | one of Manager, Engineer (Workshop), Engineer (Field), Admin. Owner and Super Admin are created by hand |
| email | nobody in the app | read at sign in |
| status | nobody in the app | read at sign in and at the splash; must be `Active` for the splash to open the dashboard |
| fcmToken | nobody in the app | read when "notifications" are sent (they are only logged) |

### `Jobs` (document id = `job.<jobId>`, for example `job.JID0041125`)
| Field | Written by | Notes |
|---|---|---|
| jobId | New job | `JID` + 3 digits + month and year (MMyy) |
| customerId | New job | `CID` + 3 digits + MMyy |
| customerName, contractNo | New job, Edit job | contractNo is the customer's mobile number (no +91) |
| make, serialNumber, purchaseDate | New job, Edit job | |
| warrantyStatus | New job, Edit job | `In Warranty` or `Out of Warranty` |
| complaintMethod | New job, Edit job | `Online`, `By Mobile Call`, `Walk-in`, `Other` |
| complaintText | New job, Edit job | free text, only used with `Other` |
| complaintType | New job, Edit job; **cleared** by an engineer's Complete | `Field` or `Workshop` |
| customerType | New job, Edit job | `Regular` or `VIP` |
| assignedEngineer | New job, Edit job; **cleared** by an engineer's Complete | the engineer's full name (not a user id) |
| issues | New job, Edit job | list of the ticked problems |
| description | New job, Edit job | |
| createdByName, createdByRole | New job | |
| status | New job, Job status, Complete, End | `New`, `Pending`, `Completed`, `Ended` |
| completedBy | Engineer Complete | `"<role>: <name>"` |
| payment | New job | `"0"`, never changed |
| createdDateTime | New job | `dd/MM/yy hh:mm a` |
| createdAtTimestamp | New job | number (milliseconds); the list is sorted by it |
| complaintDate | New job | same text as createdDateTime. The job card and the dashboard parse it with `dd/MM/yy` |
| completionDate | New job | today plus 7 days, `dd/MM/yy` |
| lastUpdatedBy, lastUpdatedAt, lastUpdatedTimestamp | Edit job | |

The Kotlin class `Job` reads only: jobId, customerId, customerName, assignedEngineer, complaintDate, completionDate, status, createdDateTime, createdAtTimestamp.

### `Jobs/<job>/updates` (document id = `<Role:.Name>.<dd-MM-yyyy>.<hh-mm a>`)
One document per engineer update; never edited. Fields: description, make, serialNumber, sparePartsUsed (text), nextDayRepair (`Needed` / `Not-Needed`), needAnotherEngineer (`Needed` / `Not-Needed`), issues (list), roleName, timestamp (`dd-MM-yyyy hh-mm a`). **Field engineer only:** workshopRepair (`Needed` / `Not-Needed`), expense (text). The role and name in the id are joined with `:.`, because the role name `Engineer (Field)` has its spaces turned into dots.

### `Jobs/<job>/Spare_Parts_Used`
| Document id | Fields |
|---|---|
| `<Role: Name>` (one per person who recorded parts) | `parts`: list of {itemCode, itemName, quantity (number)} |
| `Spare_Parts_final_bill` | `parts`: the sum of all people's lists; also edited directly by Manager, Admin, Owner |

### `Jobs/<job>/detailedBill` (document id = automatic)
One document per bill line: itemCode, itemName, quantity (number), costPerItem (number). All lines are deleted and written again on every save. **There is no field for the discount or the final amount.**

### `Customers` (document id = `customer.<customerId>`)
customerId, name, contractNo, addedBy (`"<role>: <name>"`), createdDateTime. One new document for every job.

### `Counters`
Documents `jobCounter` and `customerCounter`, each with `count` (number). Raised by 1 inside a transaction when a job is created.

### `Spare_Parts_Stock` (document id = part code, for example `SP001`)
itemName, stockQuantity (text), lastUpdatedBy, lastUpdatedOn. There is also a document `master` with `stockList`, a list of `"code: name: qty"` text lines, written by the stock screen's Done button (see E.4). The stock screen and every other screen read one document per part.

### `Spare_Parts_Prices` (document id = part code)
itemName, price (text), lastUpdatedBy, lastUpdatedOn (`dd/MM/yyyy hh:mm a`).

### `Spare_Parts_Price_History`
Intended id `<code>_SPH_<dd/MM/yyyy hh:mm a>`; the `/` in the date makes it a nested path (E.15). Fields: itemName, price, updatedBy, updatedOn.

### `Spare_Parts_Orders` (document id = `SPODR.<ddMMyy>.<HHmm>`)
orderedBy (`"Role: Name"`), orderedOn (`dd/MM/yyyy hh:mm a`), status (`Pending`, `Partially Arrived`, `Not Arrived`, `Completed`), orderedParts (list of `"CODE - Name: qty"` text). When parts arrive their lines are removed from the list; a Completed order has an empty list. The Kotlin class `SparePartsOrder` mirrors this.

### `Spare_Parts_Order_History`
Intended id `<orderId>-<status>-<dd/MM/yyyy hh:mm a>` (nested path, E.15). Fields: orderId, status, timestamp. The history screen reads other fields (itemCode, itemName, orderedQty, orderedOn).

## 2. Firebase Storage
| Path | Content |
|---|---|
| `Jobs/job.<jobId>/images/<Role:.Name>.<dd-MM-yyyy>.<hh-mm a>.cardImg<N>.jpg` | photo N of 1 to 9 (1 to 6 from New or Edit job; 1 to 9 from the engineer update forms) |
| `Jobs/job.<jobId>/recordings/<Role:.Name>.<date>.<time>.<complaint, issue, or spare>.mp3` | voice note |

The role and name prefix is how the app decides whose photo it is (Edit job shows only photos whose name starts with Manager, Admin, Super Admin or Owner). The same card number from two uploads in the same minute would have the same file name.

## 3. On the phone (`AppPreferences`, SharedPreferences)
isLogin, userId (never set), role, name, phone, email, status, photoUrl.

## 4. Relations
```mermaid
erDiagram
  Users ||--o{ Jobs : "creates / is assigned (by name)"
  Jobs ||--o{ Updates : "has"
  Jobs ||--o{ SparePartsUsed : "has"
  Jobs ||--o{ DetailedBill : "has"
  Jobs }o--|| Customers : "customerId"
  SparePartsUsed }o--o{ SparePartsStock : "itemCode"
  SparePartsPrices ||--o| SparePartsStock : "itemCode"
  SparePartsOrders }o--o{ SparePartsStock : "adds on arrival"
  SparePartsOrders ||--o{ OrderHistory : "log"
  SparePartsPrices ||--o{ PriceHistory : "log"
```
Links are by **text** (a job stores the engineer's name, not an id), so renaming a person breaks the link.
