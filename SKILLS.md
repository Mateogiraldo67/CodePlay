# GHTFramework Skills Index

This repository contains specialized AI skills for enterprise UI development using the GHTFramework component library.

## Available Skills

### 🎯 `ght-framework-generator`
**Enterprise HTML Generator with Validation**

Generates production-ready HTML pages using exclusively GHTFramework components with comprehensive validation.

- **Focus**: HTML/JS generation and validation
- **Use Case**: Building complete interface pages  
- **Validation**: 24+ component and structure checks
- **Output**: index.html + index.js files
- **Reliability**: 99.9% framework compliance

```bash
# From GHTCorp repository
npx skills add https://github.com/GHTCorp/UI-UX --skill ght-framework-generator
```

### 🎨 `ght-ui-advisor`  
**Expert UI/UX Advisory and Best Practices**

Provides strategic design guidance, component selection advice, and enterprise UX best practices for GHTFramework projects.

- **Focus**: Strategic UI/UX planning and advice
- **Use Case**: Design decisions and optimization
- **Coverage**: Component selection, layouts, accessibility, UX patterns
- **Expertise**: Enterprise design standards

```bash
# From GHTCorp repository
npx skills add https://github.com/GHTCorp/UI-UX --skill ght-ui-advisor
```

## Installation Options

### Install All Skills (GHTCorp Internal)
```bash
# From company GitHub repository
npx skills add https://github.com/GHTCorp/UI-UX

# From local clone
npx skills add ./UI-UX

# With specific branch/tag
npx skills add https://github.com/GHTCorp/UI-UX#main
```

### Install Specific Skills
```bash  
# Generator only
npx skills add https://github.com/GHTCorp/UI-UX --skill ght-framework-generator

# Advisor only  
npx skills add https://github.com/GHTCorp/UI-UX --skill ght-ui-advisor

# Both skills
npx skills add https://github.com/GHTCorp/UI-UX --skill ght-framework-generator --skill ght-ui-advisor
```

### Target Specific Agents
```bash
# Install for GitHub Copilot only
npx skills add https://github.com/GHTCorp/UI-UX -a github-copilot

# Install for multiple agents
npx skills add https://github.com/GHTCorp/UI-UX -a claude-code -a cursor
```

## Recommended Workflow

1. **Plan** → Use `ght-ui-advisor` for design strategy and component selection
2. **Generate** → Use `ght-framework-generator` for HTML/JS implementation  
3. **Iterate** → Refine based on results and user feedback

## Framework Components

The skills work with GHTFramework's complete component library:

### 📝 Forms
- Text inputs, dropdowns, selects  
- Date pickers, checkboxes, radio buttons
- Tag fields, multi-select, transfer lists
- Buttons (primary, secondary, tertiary)

### 📊 Data Display
- Responsive tables with sorting
- Cards and AG-Grid integration
- Tabs, collapse, stepper components  
- Progress indicators

### 🔧 Layout & Utilities  
- 12-column responsive grid
- Spacing utilities (margin, padding)
- Complete icon library (ght-icons-*)
- Header navigation

### 🪟 Modals & Overlays
- Alerts, modals, panels
- Tooltips, toasts, onboarding  
- Proper z-index management

### ♿ Accessibility
- WCAG-compliant components
- Keyboard navigation support
- Screen reader optimization
- Focus management

## Success Metrics

- ⚡ **10x faster** interface development
- 🎯 **0 framework conflicts** - Pure GHTFramework output
- ✅ **100% component validation** before generation
- 🏢 **Enterprise-grade** production-ready code
- ♿ **Full accessibility** compliance built-in

## Documentation

Complete framework documentation included:

```
docs/
├── components/
│   ├── forms/              # All input components
│   ├── data/               # Tables, cards, data display
│   ├── utilities/          # Layout, icons, spacing
│   ├── modals/             # Overlays and dialogs  
│   └── accessibility/      # A11y guidelines
├── feature/                # Page specifications  
└── framework_index.md      # Complete reference
```

## Compatible Agents

Works with all major AI coding assistants:

- **GitHub Copilot** ✅
- **Claude Code** ✅  
- **Cursor** ✅
- **Cline** ✅
- **VSCode Extensions** ✅
- **And many more!**

## Contributing

Help improve the skills:

1. Fork the repository
2. Add new components or improve validation  
3. Test with provided examples
4. Submit pull request

## License

MIT License - Enterprise-friendly open source.

---

**Perfect for enterprise teams building consistent, accessible web interfaces** 🚀