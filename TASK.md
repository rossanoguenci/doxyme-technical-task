# Technical task \- To be completed in advance.

Style the call control bar as per the design.  [Starter CodeSandbox](https://codesandbox.io/p/sandbox/call-control-bar-starter-3pkplw?file=%2Fsrc%2Fstyles.css).

## What we're looking for

Create a visually rich, accessible, and highly animated control bar component that manages the user's media state (Camera/Microphone), provides access to settings, and allows them to leave the call.

We're only looking for visuals here; no behaviour/business logic should be implemented.

**Key differentiator**: We aren't just toggling booleans; we are communicating state changes through fluid, physics-based animation.

### Requirements

* Camera & Mic buttons should toggle between on/off state  
* The options button should reveal a context menu  
* Show us some visual "wow factor".  
* WCAG 2.2 AA standards compliant


### Ideas/Suggestions/Nice to haves

* Modern, CSS-only approach (latest Chrome only)  
* Usage of 'Motion' (aka Framer Motion)  
* Native tooltips  
* Fluid animations  
* Good code structure


Use any tools you would use on a normal day-to-day basis, including AI

![](./public/image1.png)

![](./public/image2.png)

**Call Control Bar styles**

display: inline-flex;  
padding: 8px;  
justify-content: center;  
align-items: center;  
gap: 8px;  
border-radius: var(--Radius-Radius-16, 16px);  
border: 1px solid var(--incall-controlbar-base-border, rgba(255, 255, 255, 0.12));  
background: var(--incall-controlbar-base-background, rgba(0, 0, 0, 0.70));  
backdrop-filter: blur(50px);

**Call Control Button styles**

display: flex;  
height: 48px;  
padding: 12px 4px 12px 12px;  
justify-content: center;  
align-items: center;  
gap: 2px;  
border-radius: 8px;  
background: var(--incall-controlbar-cells-default, rgba(255, 255, 255, 0.00));

**Hang up button styles**

display: flex;  
width: 48px;  
height: 48px;  
padding: 12px;  
justify-content: center;  
align-items: center;  
gap: 8px;  
aspect-ratio: 1/1;  
border-radius: 8px;  
background: var(--incall-controlbar-cells-negative, \#D12525);
