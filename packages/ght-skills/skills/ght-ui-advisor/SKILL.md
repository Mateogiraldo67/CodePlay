---
name: ght-ui-advisor
description: 🎨 Expert UI/UX advisor for GHTFramework implementations. Provides design recommendations, component selection guidance, layout optimization, and accessibility best practices for enterprise web applications.
keywords: ["ui", "ux", "design", "advisor", "ghtframework", "accessibility", "layout", "best-practices", "enterprise"]
version: "1.0.0"
author: "GHTFramework"
license: "MIT"
---

# GHT UI/UX Advisor

Expert advisory skill for making optimal design decisions when building interfaces with GHTFramework. This skill helps you choose the right components, optimize layouts, and follow enterprise UX best practices.

## Purpose

This skill provides strategic UI/UX guidance for GHTFramework projects, focusing on:
- Component selection and composition
- Layout organization and hierarchy
- User experience optimization  
- Accessibility compliance
- Enterprise design patterns
- Performance considerations

---

## When to Use

Use this skill when you need guidance on:

- **Component Selection**: "Which input component should I use for this use case?"
- **Layout Planning**: "How should I organize this dashboard layout?"
- **User Experience**: "How can I improve the user flow for this form?"
- **Accessibility**: "How do I make this interface accessible?"
- **Design Patterns**: "What's the best pattern for enterprise data tables?"
- **Performance**: "How can I optimize this page for better performance?"

---

## Advisory Areas

### 🎯 Component Selection Strategy

When users ask about which components to use:

1. **Analyze the use case** - Understand the user's requirements
1. **Reference GHTFramework docs** - Use `semantic_search("component documentation")` to find available components
3. **Consider context** - Think about user type (admin, customer, etc.)
4. **Recommend optimal choice** - Suggest best component with rationale

**Example Questions:**
- "What input type should I use for searching customers?"
- "Should I use a modal or panel for this workflow?"
- "Which button style fits this action hierarchy?"

### 🏗️ Layout Architecture

For layout and structure questions:

1. **Read layout documentation** - Use `semantic_search("layout grid system")` or `file_search("**/*layout.md")`
2. **Consider screen sizes** - Think responsive design
3. **Plan content hierarchy** - Organize information effectively  
4. **Use grid system properly** - Apply 12-column grid best practices

**Example Questions:**
- "How should I structure a customer management dashboard?"
- "What's the best layout for a report page with filters?"
- "How do I organize multiple forms on one page?"

### ♿ Accessibility Excellence  

For accessibility guidance:

1. **Check accessibility docs** - Use `semantic_search("accessibility guidelines")` or `file_search("**/*accessibility*.md")`
2. **Consider WCAG guidelines** - Ensure compliance
3. **Think about all users** - Include keyboard navigation, screen readers
4. **Test interaction patterns** - Verify usability

**Example Questions:**
- "How do I make this table accessible?"
- "What ARIA attributes should I add?"
- "How do I improve keyboard navigation?"

### 🎨 Enterprise UX Patterns

For enterprise interface patterns:

1. **Follow established patterns** - Use proven enterprise conventions
2. **Consider workflow efficiency** - Optimize for power users
3. **Maintain consistency** - Follow GHTFramework standards
4. **Think scalability** - Design for growth

**Example Questions:**
- "What's the standard pattern for bulk actions?"
- "How should I handle complex data entry?"
- "What's the best approach for multi-step workflows?"

---

## Advisory Methodology

### Step 1: Understand Context
- What type of user will use this interface?
- What are the primary goals and tasks?
- What constraints exist (technical, business, accessibility)?
- What's the expected data volume?

### Step 2: Reference Documentation  
- Read relevant GHTFramework component docs
- Check existing patterns and examples
- Review accessibility and utility guidelines
- Consider framework capabilities and limitations

### Step 3: Provide Recommendations
- Give clear, actionable advice
- Explain the reasoning behind suggestions
- Provide specific GHTFramework component recommendations
- Include implementation notes when helpful

### Step 4: Consider Alternatives
- Mention alternative approaches when relevant
- Explain trade-offs between different options
- Consider future maintenance and scalability
- Think about edge cases and error scenarios

---

## Example Advisory Responses

### Input Selection Advisory
**Question:** "What input should I use for a customer search field?"

**Advisory Response:**
Based on your use case, I recommend using the **Text Input with Autocomplete pattern**:

```html
<div class="ght-textfield-container">
  <label class="ght-textfield-label">Search Customers</label>
  <div class="ght-textfield-wrapper ght-medium">
    <input type="text" class="ght-textfield" 
           placeholder="Enter customer name or ID..."
           autocomplete="off">
  </div>
</div>
```

**Reasoning:**
- Text input allows flexible search (name, ID, email)
- Medium size provides good visibility
- Autocomplete off prevents browser interference  
- Clear placeholder guides user input

**Alternative:** If you have a small, known customer list (< 100), consider using a **Select Dropdown** instead for better user experience.

### Layout Organization Advisory  
**Question:** "How should I organize a dashboard with widgets, filters, and data table?"

**Advisory Response:**  
I recommend the **3-Section Dashboard Pattern**:

```html
<main class="ght-pt-24">
  <!-- 1. Header with key metrics (widgets) -->
  <section class="ght-mb-24">
    <div class="ght-row">
      <div class="ght-col-3">[Widget 1]</div>
      <div class="ght-col-3">[Widget 2]</div>
      <div class="ght-col-3">[Widget 3]</div>
      <div class="ght-col-3">[Widget 4]</div>  
    </div>
  </section>

  <!-- 2. Filters and actions -->  
  <section class="ght-mb-24">
    <div class="ght-row">
      <div class="ght-col-8">[Filter Controls]</div>
      <div class="ght-col-4">[Action Buttons]</div>
    </div>
  </section>

  <!-- 3. Main data table -->
  <section class="ght-mb-24">
    <div class="ght-row">
      <div class="ght-col-12">[Data Table]</div>
    </div>
  </section>
</main>
```

**Benefits:**
- Clear visual hierarchy (metrics → controls → data)
- Responsive design that works on all screens
- Follows enterprise dashboard conventions
- Proper spacing for breathing room

---

## Best Practices for Advisory

### ✅ Do This
- Always reference actual GHTFramework documentation
- Provide specific, implementable recommendations  
- Explain the reasoning behind suggestions
- Consider accessibility from the start
- Think about the end user's workflow
- Mention performance implications when relevant

### ❌ Avoid This  
- Don't recommend non-GHTFramework solutions
- Don't give vague or generic advice
- Don't ignore accessibility considerations
- Don't overlook responsive design needs
- Don't recommend overly complex solutions
- Don't forget to consider maintenance implications

---

## Integration with Other Skills

This advisory skill works perfectly with:
- **ght-framework-generator** - Get advice, then generate implementation
- **GHT_Framework agent** - Strategic planning before detailed generation
- Any UI/UX validation tools

**Recommended Workflow:**
1. Use `ght-ui-advisor` for strategic planning and component selection
2. Use `ght-framework-generator` for actual HTML/JS implementation
3. Iterate based on results and user feedback

---

Remember: Great enterprise UX comes from understanding users, following proven patterns, and maintaining consistency across the entire application.