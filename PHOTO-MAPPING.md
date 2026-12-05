# Photo Mapping

This file is the source of truth for assigning images to website content. A photo should not be moved to a project or experience based on appearance alone. Gard confirms every assignment.

## Send A Mapping

Use this format in a message:

```text
Photo: IMG_2411.jpg
Use for: Project
Project or experience: fpv-drone-builds
Placement: Cover or supporting
Caption: Optional caption written by Gard
Approved for public website: Yes
```

`Project or experience` should use the website slug or the exact experience name. Send one block per image. If placement or public approval is missing, the image stays unmapped.

## Project Images

| Published file | Current assignment | Placement | Approval |
| --- | --- | --- | --- |
| `distributed-elevator-system.jpg` (source: `signal-2026-07-11-07-30-23-935.png`) | `distributed-elevator-system` | Cover | Confirmed by Gard |
| `fpv-drone-flight.jpg` (source: `drone.jpg`) | `fpv-drone-builds` | Cover and homepage technical panel | Confirmed by Gard |
| `story-clip-2.mp4` (first five seconds of source video) | `fpv-drone-builds` | Supporting video | Confirmed by Gard |
| `servo-labeled-system.png` (English version of `signal-2026-07-11-07-26-27-941.jpg`) | `analog-servo-controller` | Supporting | Confirmed by Gard |
| `control-system-diagram.png` (source: `control-system-diagram-english.png`) | `analog-servo-controller` | Supporting | Confirmed by Gard |
| `servo-breadboard-full.jpg` (source: `IMG_0168.jpg`) | `analog-servo-controller` | Cover and homepage technical panel | Confirmed by Gard |
| `servo-schematic.png` (source: `signal-2026-07-11-07-26-27-941_002.png`) | `analog-servo-controller` | Supporting | Confirmed by Gard |
| `tieup-first-sketch.png` (source: `IMG_3466.PNG`) | `tieup-social-platform` | Cover | Confirmed by Gard |
| `quadcopter-competition.jpg` (photo sent by Gard, cropped to 3:2) | `quadcopter-flight-control` | Cover | Sent by Gard for this project (2026-12-04) |
| `quadcopter-test-rig.jpg` (Drive Labs/Lab2/HW_lab_2_Report/figures/`image12.jpg`, cropped) | `quadcopter-flight-control` | Supporting | Proposed 2026-12-04, needs Gard's confirmation |
| `quadcopter-motor-test.jpg` (Drive Labs/Lab2/HW_lab_2_Report/figures/`image11.jpg`, cropped) | `quadcopter-flight-control` | Supporting | Proposed 2026-12-04, needs Gard's confirmation |
| `quadcopter-ground-station.jpg` (Drive Labs/Lab 5/`WhatsApp Image 2026-11-20 at 5.51.02 PM.jpeg`) | `quadcopter-flight-control` | Supporting | Proposed 2026-12-04, needs Gard's confirmation |
| `quadcopter-hover-flight.png` (Lab 5 report figure `d6_mod1_timeconstant.png`) | `quadcopter-flight-control` | Supporting | Proposed 2026-12-04, needs Gard's confirmation |
| `quadcopter-takeoff-tilt.png` (Lab 5 log analysis `takeoff_tilt.png`) | `quadcopter-flight-control` | Supporting | Proposed 2026-12-04, needs Gard's confirmation |
| `family-business.jpg` | Unused | None | Removed from public experience per Gard |

## Experience Images

| Published file | Current assignment | Placement | Approval |
| --- | --- | --- | --- |
| `stealth-startup-mark.jpg` | Stealth startup | Mark | Confirmed by Gard |
| `norwegian-armed-forces-mark.jpg` | Norwegian Armed Forces roles | Mark | Confirmed by Gard |
| `sundvolden-mark.png` | Sundvolden Hotel | Mark | Confirmed by Gard |
| `nfea-mark.jpeg` | NFEA board membership | Mark | Confirmed by Gard |
| `contactor-ntnu-mark.jpeg` | Contactor NTNU | Mark | Confirmed by Gard |
| `holevaeringen-il-mark.jpeg` | Cross-country skiing coach | Mark | Confirmed by Gard |

## Site Images

| Published file | Current assignment | Placement | Approval |
| --- | --- | --- | --- |
| `family-business-portrait.jpg` | Unused | None | Removed from public experience per Gard |
| `military-field.jpg` (source: `IMG_9094.jpg`) | Unused, file removed | None | Removed from the site per Gard (2026-11-18 redesign) |
| `military-hero.jpg` (source: `IMG_9093.jpg`) | Unused, file removed | None | Removed from the site per Gard (2026-11-18 redesign) |

When a mapping is confirmed, update the approval column to `Confirmed by Gard`, update the relevant entry in `app/content/projects.ts`, `app/content/experience.ts`, or `app/content/profile.ts`, and run `pnpm check` before deployment.
