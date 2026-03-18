# GHT Icons Reference Guide

## 📌 Agent Instructions

When generating HTML with icons, **ALWAYS follow this exact pattern**:

**MANDATORY USAGE:** `<i class="ght-icons ght-icons-[name]"></i>`  
**CORRECT EXAMPLE:** `<i class="ght-icons ght-icons-save"></i>`

**⚠️ CRITICAL RULES:**
- ✅ Use BOTH classes: base `ght-icons` + specific `ght-icons-[name]`
- ✅ Base class `ght-icons` is REQUIRED for CSS selectors and styling
- ❌ NEVER use only `ght-icons-[name]` (missing base class)
- ❌ NEVER invent icon names not in this list
- ✅ If an icon doesn't exist below, use NO ICON or ask user

**Why both classes?** The base `ght-icons` class is used as a CSS selector for styling icons within components (like different colors inside buttons).

**Icon Validation:** Before using any icon, verify it exists in the list below. If uncertain, omit the icon entirely rather than using a non-existent one.

---

## 🗂️ Icon Categories

### General Actions
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-save` | Save |
| `ght-icons-print` | Print |
| `ght-icons-download` | Download file |
| `ght-icons-upload` | Upload file |
| `ght-icons-add` | Add element |
| `ght-icons-delete` | Delete |
| `ght-icons-edit` | Edit |
| `ght-icons-copy` | Copy |
| `ght-icons-paste` | Paste |
| `ght-icons-undo` | Undo |
| `ght-icons-refresh` | Refresh / reload |
| `ght-icons-sync` | Synchronize |
| `ght-icons-sync-partial` | Partial sync |
| `ght-icons-sync-error` | Sync error |
| `ght-icons-sync-history` | Sync history |
| `ght-icons-search` | Search |
| `ght-icons-filter` | Filter |
| `ght-icons-send` | Send |
| `ght-icons-move` | Move |
| `ght-icons-transfer` | Transfer |
| `ght-icons-split` | Split |
| `ght-icons-execute` | Execute |
| `ght-icons-update` | Update |
| `ght-icons-discard` | Discard |
| `ght-icons-clear` | Clear |
| `ght-icons-close` | Close |
| `ght-icons-expand` | Expand |
| `ght-icons-expand-info` | Expand info |
| `ght-icons-collapse` | Collapse |
| `ght-icons-maximize` | Maximize |
| `ght-icons-maximize-2` | Maximize (alternative) |
| `ght-icons-minimize` | Minimize |
| `ght-icons-restore` | Restore |
| `ght-icons-translate` | Translate |
| `ght-icons-generate-text` | Generate text |
| `ght-icons-quick-fill` | Quick fill |
| `ght-icons-autofill` | Autofill |
| `ght-icons-autocomplete` | Autocomplete |
| `ght-icons-assign` | Assign |

### Confirmation / Status
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-check` | Selected / confirmed |
| `ght-icons-check-checked` | Checkbox checked |
| `ght-icons-check-indeterminate` | Checkbox indeterminate |
| `ght-icons-done` | Done / completed |
| `ght-icons-all-done` | All done |
| `ght-icons-success` | Success |
| `ght-icons-error` | Error |
| `ght-icons-alert` | Alert |
| `ght-icons-alert-2` | Alert (alternative) |
| `ght-icons-ban` | Banned / blocked |
| `ght-icons-accept-box` | Accept in box |
| `ght-icons-verified` | Verified |
| `ght-icons-box-done` | Box completed |
| `ght-icons-hold` | On hold |
| `ght-icons-pause` | Paused |
| `ght-icons-play` | Play / start |
| `ght-icons-stop` | Stop |

### Navigation / UI
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-home` | Home |
| `ght-icons-menu` | Hamburger menu |
| `ght-icons-menu-hide` | Hide menu |
| `ght-icons-more` | More |
| `ght-icons-more-options` | More options (dropdown) |
| `ght-icons-view` | View |
| `ght-icons-mosaic` | Mosaic view |
| `ght-icons-new-page` | New page |
| `ght-icons-settings` | Settings |
| `ght-icons-set` | Set / adjust |
| `ght-icons-detail` | Detail |
| `ght-icons-information` | Information |
| `ght-icons-question` | Question / help |
| `ght-icons-about` | About |
| `ght-icons-help-center` | Help center |
| `ght-icons-pin` | Pin |
| `ght-icons-pin-off` | Unpin |
| `ght-icons-eye-slash` | Hide / not visible |
| `ght-icons-column` | Columns |
| `ght-icons-grip` | Drag handle |
| `ght-icons-loading` | Loading |
| `ght-icons-language` | Language |

### Arrows / Direction
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-arrow-up` | Up |
| `ght-icons-arrow-down` | Down |
| `ght-icons-arrow-left` | Left |
| `ght-icons-arrow-right` | Right |
| `ght-icons-arrow-left-up` | Up left |
| `ght-icons-arrow-left-down` | Down left |
| `ght-icons-arrow-right-top` | Up right |
| `ght-icons-arrow-right-down` | Down right |
| `ght-icons-arrow-s-up` | Simple arrow up |
| `ght-icons-arrow-s-down` | Simple arrow down |
| `ght-icons-arrow-s-left` | Simple arrow left |
| `ght-icons-arrow-s-right` | Simple arrow right |
| `ght-icons-arrow-d-up` | Double arrow up |
| `ght-icons-arrow-d-down` | Double arrow down |
| `ght-icons-arrow-d-left` | Double arrow left |
| `ght-icons-arrow-d-right` | Double arrow right |
| `ght-icons-arrow-c-up` | Curved arrow up |
| `ght-icons-arrow-c-up-left` | Curved arrow up left |
| `ght-icons-arrow-c-up-right` | Curved arrow up right |
| `ght-icons-arrow-c-down-left` | Curved arrow down left |
| `ght-icons-arrow-c-down-right` | Curved arrow down right |
| `ght-icons-arrow-c-right` | Curved arrow right |
| `ght-icons-arrows` | Combined arrows |
| `ght-icons-two-arrow-d-left` | Double arrow left |
| `ght-icons-two-arrow-d-right` | Double arrow right |
| `ght-icons-arrow-navigate-to-end-d-left` | Navigate to start |
| `ght-icons-arrow-navigate-to-end-d-right` | Navigate to end |

### Users / People
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-user` | User |
| `ght-icons-user-group` | User group |
| `ght-icons-customers` | Customers |
| `ght-icons-human-resources` | Human resources |
| `ght-icons-truck-driver` | Truck driver |
| `ght-icons-supplier` | Supplier |
| `ght-icons-access` | Access |
| `ght-icons-locked` | Locked / no access |
| `ght-icons-unlock` | Unlocked |
| `ght-icons-password` | Password |
| `ght-icons-logout` | Log out |
| `ght-icons-security` | Security |
| `ght-icons-le-users` | Users (LE) |

### Files / Documents
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-files` | Files |
| `ght-icons-file-plus` | New file |
| `ght-icons-pdf` | PDF |
| `ght-icons-excel` | Excel |
| `ght-icons-word` | Word |
| `ght-icons-powerpoint` | PowerPoint |
| `ght-icons-url` | URL / link |
| `ght-icons-awb-download` | Download AWB |
| `ght-icons-log` | Log |
| `ght-icons-report` | Report |
| `ght-icons-invoice` | Invoice |
| `ght-icons-composition` | Composite document |

### Dates / Time
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-calendar-date` | Calendar date |
| `ght-icons-calendar-range` | Date range |
| `ght-icons-history` | History |
| `ght-icons-recent` | Recent |
| `ght-icons-timeline` | Timeline |
| `ght-icons-bell` | Notification / bell |
| `ght-icons-announcement` | Announcement |

### Products / Inventory
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-inventory` | Inventory |
| `ght-icons-inventory-group` | Inventory group |
| `ght-icons-products` | Products |
| `ght-icons-hardgoods` | Hard goods |
| `ght-icons-merchs` | Merchandise |
| `ght-icons-barcode` | Barcode |
| `ght-icons-qr-code` | QR code |
| `ght-icons-qr-code-scan` | Scan QR |
| `ght-icons-qr-code-update` | Update QR |
| `ght-icons-tags` | Tags |
| `ght-icons-get-product` | Get product |
| `ght-icons-add-product-sales` | Add product to sales |
| `ght-icons-add-item` | Add item |
| `ght-icons-scan-gun` | Scan gun |
| `ght-icons-bunch` | Bunch / set |

### Sales / Commerce
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-shopping-cart` | Shopping cart |
| `ght-icons-sales` | Sales |
| `ght-icons-deal` | Deal |
| `ght-icons-payment` | Payment |
| `ght-icons-payment-2` | Payment (alternative) |
| `ght-icons-safe-payment` | Safe payment |
| `ght-icons-credit` | Credit |
| `ght-icons-financial-operations` | Financial operations |
| `ght-icons-accounting` | Accounting |
| `ght-icons-commercial` | Commercial |
| `ght-icons-purchase` | Purchase |
| `ght-icons-create-order` | Create order |
| `ght-icons-single-order` | Single order |
| `ght-icons-order-switch` | Order switch |
| `ght-icons-order-switch-back` | Revert order switch |
| `ght-icons-existing-quote` | Existing quote |
| `ght-icons-sell-fast` | Fast sale |
| `ght-icons-exportable-offer` | Exportable offer |
| `ght-icons-competition` | Competition |
| `ght-icons-business-and-trade` | Business and trade |
| `ght-icons-markup` | Markup |

### Logistics / Transport
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-truck` | Generic truck |
| `ght-icons-truck-2` | Truck (alternative) |
| `ght-icons-truck-2-axle` | 2-axle truck |
| `ght-icons-truck-2-axle-semi-trailer-1-axle` | 2-axle truck + 1-axle semi-trailer |
| `ght-icons-truck-2-axle-semi-trailer-3-axle` | 2-axle truck + 3-axle semi-trailer |
| `ght-icons-truck-2-axle-trailer-2-axle` | 2-axle truck + 2-axle trailer |
| `ght-icons-truck-2-axle-trailer-3-axle` | 2-axle truck + 3-axle trailer |
| `ght-icons-truck-3-axle-double-track` | 3-axle double-track truck |
| `ght-icons-truck-3-axle-semi-trailer-1-axle` | 3-axle truck + 1-axle semi-trailer |
| `ght-icons-truck-3-axle-semi-trailer-2-axle` | 3-axle truck + 2-axle semi-trailer |
| `ght-icons-truck-3-axle-semi-trailer-3-axle` | 3-axle truck + 3-axle semi-trailer |
| `ght-icons-truck-3-axle-trailer-2-axle` | 3-axle truck + 2-axle trailer |
| `ght-icons-truck-3-axle-trailer-3-axle` | 3-axle truck + 3-axle trailer |
| `ght-icons-truck-4-axle` | 4-axle truck |
| `ght-icons-truck-4-axle-trailer-2-axle` | 4-axle truck + 2-axle trailer |
| `ght-icons-truck-trailer-2-axle` | Truck + 2-axle trailer |
| `ght-icons-delete-truck` | Delete truck |
| `ght-icons-carrier` | Carrier |
| `ght-icons-transport` | Transport |
| `ght-icons-commute` | Commute / route |
| `ght-icons-warehouse` | Warehouse |
| `ght-icons-map` | Map |
| `ght-icons-location` | Location |
| `ght-icons-le-airplanes` | Airplanes (LE) |

### Company / Organization
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-company` | Company |
| `ght-icons-store` | Store |
| `ght-icons-database` | Database |
| `ght-icons-cloud` | Cloud |
| `ght-icons-global` | Global |
| `ght-icons-connect` | Connect |
| `ght-icons-general` | General |
| `ght-icons-strategy-settings` | Strategy settings |
| `ght-icons-allocation` | Allocation |
| `ght-icons-authorizations-central` | Central authorizations |
| `ght-icons-segment` | Segment |
| `ght-icons-group` | Group |
| `ght-icons-pivot` | Pivot table |
| `ght-icons-aggregation` | Aggregation |
| `ght-icons-value` | Value |

### Analytics / Reports
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-calculate` | Calculate |
| `ght-icons-projections` | Projections |
| `ght-icons-growth` | Growth |
| `ght-icons-priority` | Priority |
| `ght-icons-marketing` | Marketing |
| `ght-icons-le-dynamic-report` | Dynamic report (LE) |
| `ght-icons-le-report` | Report (LE) |
| `ght-icons-speed` | Speed / performance |
| `ght-icons-feedback` | Feedback |
| `ght-icons-positive-feedback` | Positive feedback |
| `ght-icons-negative-feedback` | Negative feedback |
| `ght-icons-like` | Like |
| `ght-icons-happy-status` | Happy status |
| `ght-icons-unhappy-status` | Unhappy status |
| `ght-icons-neutral-status` | Neutral status |

### Flowers / Agriculture
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-rose` | Rose |
| `ght-icons-rose-2` | Rose (variant 2) |
| `ght-icons-rose-3` | Rose (variant 3) |
| `ght-icons-rose-4` | Rose (variant 4) |
| `ght-icons-flower` | Flower |
| `ght-icons-flower-2` | Flower (alternative) |
| `ght-icons-sprout` | Sprout |
| `ght-icons-seed` | Seed |
| `ght-icons-plants-test` | Plants test |
| `ght-icons-phenological-monitoring` | Phenological monitoring |
| `ght-icons-evaporation` | Evaporation |
| `ght-icons-weather` | Weather |
| `ght-icons-night-light` | Night light |
| `ght-icons-no-light` | No light |
| `ght-icons-sensor` | Sensor |

### Quality / Control
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-quality` | Quality |
| `ght-icons-quality-2` | Quality (alternative) |
| `ght-icons-test` | Test |
| `ght-icons-substance` | Substance |
| `ght-icons-cutting` | Cutting |
| `ght-icons-tools` | Tools |
| `ght-icons-tech-support` | Tech support |
| `ght-icons-bug` | Bug |
| `ght-icons-production` | Production |

### Favorites / Rating
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-favorite-border` | Favorite (outline) |
| `ght-icons-favorite-filled` | Favorite (filled) |
| `ght-icons-favorite-outline` | Favorite (outline alt) |
| `ght-icons-star` | Star |
| `ght-icons-star-filled` | Star filled |

### LE Modules (Logistics Engine)
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-le-configuration` | LE Configuration |
| `ght-icons-le-eventlog` | LE Event log |
| `ght-icons-le-group-definition` | LE Group definition |
| `ght-icons-le-group-management` | LE Group management |
| `ght-icons-le-group-move` | LE Move group |
| `ght-icons-le-guides` | LE Guides |
| `ght-icons-le-management` | LE Management |
| `ght-icons-le-order-status` | LE Order status |
| `ght-icons-le-orders-log` | LE Orders log |
| `ght-icons-le-parameterization` | LE Parameterization |
| `ght-icons-le-reserving` | LE Reserving |
| `ght-icons-le-shipping-operative-plan` | LE Shipping operative plan |
| `ght-icons-le-shipping-projection` | LE Shipping projection |
| `ght-icons-le-shipping-simulation` | LE Shipping simulation |
| `ght-icons-le-validations` | LE Validations |

### Miscellaneous
| Class | Suggested Use |
|-------|--------------|
| `ght-icons-box` | Box |
| `ght-icons-less` | Less / reduce |
| `ght-icons-reduce` | Reduce |
| `ght-icons-plus-more` | Plus / more |
| `ght-icons-microphone` | Microphone |
| `ght-icons-clip` | Clip / attachment |
| `ght-icons-photo` | Photo / image |
| `ght-icons-color-picker` | Color picker |
| `ght-icons-unlinked` | Unlinked |
| `ght-icons-tree-indeterminate` | Indeterminate tree |
| `ght-icons-none` | None / empty |
| `ght-icons-shuffle` | Shuffle / random |
| `ght-icons-puzzle` | Puzzle / integration |
| `ght-icons-edi` | EDI |
| `ght-icons-radio` | Radio button |
| `ght-icons-radio-filled` | Radio button selected |

---

## 🤖 Agent Selection Rules

When the user requests a screen, component, or button, follow these steps:

1. **Identify the action or concept** that needs an icon (save, search, user, truck, etc.).
2. **Look up the relevant category table** or search by suggested use.
3. **Always use the exact class name** as shown (e.g. `ght-icons-save`).
4. **If no exact match exists**, pick the semantically closest icon.
5. **Never use icons from other libraries** if a suitable one exists in this list.

### Quick Mapping Reference

| User Context | Recommended Icon |
|-------------|-----------------|
| "Save" button | `ght-icons-save` |
| "Cancel" / "Close" button | `ght-icons-close` |
| "Add" / "New" button | `ght-icons-add` |
| "Delete" / "Remove" button | `ght-icons-delete` |
| "Edit" button | `ght-icons-edit` |
| "Search" button | `ght-icons-search` |
| "Filter" button | `ght-icons-filter` |
| "Export to Excel" | `ght-icons-excel` |
| "Export to PDF" | `ght-icons-pdf` |
| "Print" button | `ght-icons-print` |
| "Refresh" button | `ght-icons-refresh` |
| Hamburger / sidebar menu | `ght-icons-menu` |
| User profile | `ght-icons-user` |
| Settings / config | `ght-icons-settings` |
| Notifications | `ght-icons-bell` |
| View detail | `ght-icons-view` |
| History / log | `ght-icons-history` |
| Upload file | `ght-icons-upload` |
| Download file | `ght-icons-download` |
| Success state | `ght-icons-success` |
| Error state | `ght-icons-error` |
| Warning / alert | `ght-icons-alert` |
| Truck / shipping | `ght-icons-truck` |
| Warehouse | `ght-icons-warehouse` |
| Inventory | `ght-icons-inventory` |
| Order | `ght-icons-single-order` |
| Synchronize | `ght-icons-sync` |
| Calendar / date | `ght-icons-calendar-date` |
| Home | `ght-icons-home` |
| Back / previous | `ght-icons-arrow-left` |
| Next / forward | `ght-icons-arrow-right` |
| Expand section | `ght-icons-expand` |
| Collapse section | `ght-icons-collapse` |
| More options (kebab) | `ght-icons-more-options` |
| Copy to clipboard | `ght-icons-copy` |
| Confirm / approve | `ght-icons-check` |
| Lock / restrict access | `ght-icons-locked` |
| Logout | `ght-icons-logout` |
| Report / analytics | `ght-icons-report` |
| Calculate | `ght-icons-calculate` |