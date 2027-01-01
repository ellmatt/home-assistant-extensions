# Todo Today

[← Back to overview](../README.md)

Dashboard card that shows open items from several to-do lists together. One click makes an item due today or tomorrow.

The card is just another view of your Home Assistant lists. It does not create its own lists, and changes are saved directly to the original list.

## Setup

[Install the extensions through HACS](installation.md) first.

1. Open your dashboard and select the pencil in the upper-right corner.
2. Select **Add card > Manual**.
3. Paste this configuration and save:

```yaml
type: custom:todo-today-card
view: all
```

## Options

| Option | Description | Default |
|---|---|---|
| `view` | `today`, `tomorrow` or `all`, see below | `all` |
| `title` | Custom title | Name of the view |
| `entities` | Only show these to-do lists | All lists |

| View | Shows |
|---|---|
| `today` | Items due today and overdue items |
| `tomorrow` | Items due tomorrow |
| `all` | All open items, grouped by list |

Example with all options:

```yaml
type: custom:todo-today-card
view: today
title: To do today
entities:
  - todo.household
  - todo.garden
```

## Usage

- **Sun:** due today. Click again to remove the date.
- **Arrow:** due tomorrow. Click again to remove the date.
- **Calendar:** pick any other date.
- **Checkbox:** complete the item. It disappears from the card and stays in the original list as completed.
- **New item:** choose a list and add the item with **+**. In the `today` and `tomorrow` views, it automatically gets the matching date.

## Good to know

- The date buttons only appear for lists that support due dates. The built-in shopping list does not.
- If an item has a due time, the time is lost when you set a date through the card.
- The card is available in English and German and follows the language in your Home Assistant profile. Other languages fall back to English.
