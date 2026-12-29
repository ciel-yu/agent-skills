---
version: alpha
name: Ledger Studio
description: Utilitarian bookkeeping workspace with warm paper surfaces
colors:
  primary: "#1A1C1E"
  surface: "#F5F4F0"
  muted: "#B8B5AD"
typography:
  h1:
    fontFamily: Public Sans
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: Public Sans
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 4px
spacing:
  sm: 8px
  md: 16px
components:
  button-primary:
    backgroundColor: "{colors.brand-accent}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-secondary:
    backgroundColor: "#F5F4F0"
    textColor: "#1A1C1E"
    rounded: "{rounded.sm}"
    padding: 12px
  badge-status:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: 4px
---

## Overview

Utilitarian bookkeeping workspace with calm paper surfaces, dense tabular alignment, and dark ink hierarchy.

## Colors

Use `primary` for core text and primary actions, `surface` for workspace backgrounds, and `muted` for secondary metadata.

## Typography

Use `h1` for view headers and `body` for table rows, form controls, and status badges.

## Layout

Maintain `16px` section padding and `8px` inline control gaps across toolbars.

## Shapes

Apply `4px` corner radius across buttons, inputs, and status badges.

## Components

Primary buttons trigger form submission; secondary buttons handle cancel actions; status badges display reconciliation state inline.

## Do's and Don'ts

- Do keep workspace backgrounds on `surface`.
- Don't introduce unreferenced ad-hoc colors in controls.
