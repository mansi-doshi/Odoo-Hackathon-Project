# FleetFlow - Vehicle Management System for Odoo

## Project Overview
FleetFlow ek comprehensive Odoo module hai jo vehicle fleets, logistics, aur maintenance tasks ko efficiently manage karne ke liye banaya gaya hai. Ye vehicles ka professional registry maintain karta hai aur trip details ko real-time track karta hai.

## Features
- **Vehicle Registry:** Models, license plates, VIN numbers, aur fuel types manage karein.
- **Trip Logistics:** Trip status track karein (Draft se Completion tak) aur cargo weight validation payein.
- **Maintenance Records:** Repair details, costs, aur service dates ka hisab rakhein.
- **Automated Workflows:** Trip ya repair ke waqt vehicle status automatically update hota hai.

## Technical Details
- **Framework:** Odoo Community
- **Language:** Python
- **Database:** PostgreSQL
- **Key Models:** `fleetflow.vehicle`, `fleetflow.trip`, `fleetflow.maintenance`

## Installation
1. `fleetflow` folder ko apne Odoo custom addons directory mein copy karein.
2. Odoo service ko restart karein.
3. Odoo mein developer mode enable karein.
4. **Apps** mein jayein, **Update App List** par click karein, phir **FleetFlow** search karke install karein.