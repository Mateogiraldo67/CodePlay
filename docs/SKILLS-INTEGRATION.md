# 🔧 GHTFramework Skills Integration Guide

## Integration into UI-UX Monorepo

This guide explains how to integrate the GHTFramework AI skills into your existing `UI-UX` monorepo.

### Step 1: Choose Integration Strategy

#### Option A: Skills as Package (Recommended)
```bash
# Create skills package
UI-UX/packages/ght-skills/
├── package.json
├── README.md  
├── skills/
│   ├── ght-framework-generator/
│   │   └── SKILL.md
│   └── ght-ui-advisor/
│       └── SKILL.md
```

#### Option B: Skills in .github (Simple)
```bash
# Place in .github directory  
UI-UX/.github/skills/
├── ght-framework-generator/
│   └── SKILL.md
└── ght-ui-advisor/
    └── SKILL.md
```

### Step 2: Copy Skills to UI-UX Repo

```bash
# From current project directory
cp -r .github/skills/ /path/to/UI-UX/.github/
cp SKILLS.md /path/to/UI-UX/
cp README.md /path/to/UI-UX/SKILLS-README.md

# Or for package approach
mkdir -p /path/to/UI-UX/packages/ght-skills
cp -r .github/skills/ /path/to/UI-UX/packages/ght-skills/skills/
cp packages-ght-skills-* /path/to/UI-UX/packages/ght-skills/
```

### Step 3: Update Paths for Dependencies

The skills reference documentation at:
- `../../docs/components/` - Component documentation
- `../../docs/feature/` - Page specifications  
- `../ght-framework/` - Framework package (if using package structure)

### Step 4: Test Installation

From UI-UX repo root:
```bash
# Test skills discovery
npx skills add ./ --list

# Test specific skill installation  
npx skills add ./ --skill ght-framework-generator

# Verify installation works
npx skills list
```

### Step 5: Document for Team

Update main UI-UX README to include:

```markdown
## 🤖 AI Skills

This monorepo includes AI skills for automated interface generation:

- **ght-framework-generator** - Generates HTML/JS pages with validation
- **ght-ui-advisor** - Provides UI/UX design guidance

### Installation
\`\`\`bash
npx skills add https://github.com/GHTCorp/UI-UX
\`\`\`

See [SKILLS.md](SKILLS.md) for complete documentation.
```

### Step 6: Integration with Existing Packages

#### Link with ght-docs
```bash
# Skills can reference ght-docs package
"dependencies": {
  "@ghtcorp/docs": "workspace:*"
}
```

#### Link with ght-framework
```bash
# Skills can validate against framework package
"peerDependencies": {
  "@ghtcorp/framework": "workspace:*"  
}
```

### Development Workflow

1. **Develop Components** in `packages/ght-framework/`
2. **Document Components** in `packages/ght-docs/` or `docs/`
3. **Update Skills** to reference new components
4. **Test Skills** generate pages correctly
5. **Deploy** updated skills for team use

### CI/CD Integration

Add to `.github/workflows/`:

```yaml
name: Test Skills
on: [push, pull_request]

jobs:
  test-skills:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - name: Test skills installation
        run: |
          npx skills add ./ --list
          npx skills add ./ --skill ght-framework-generator -y
```

## Benefits of Monorepo Integration

- ✅ **Single source of truth** - Skills, docs, and framework in one place
- ✅ **Atomic updates** - Change component + skill + docs together  
- ✅ **Version alignment** - Skills always match framework version
- ✅ **Team efficiency** - Easy for developers to find and use
- ✅ **CI/CD simplification** - Test everything together

## File Locations After Integration

```
UI-UX/
├── packages/
│   ├── ght-framework/     # Your framework
│   └── ght-skills/        # 🆕 AI skills package
├── docs/components/       # Referenced by skills
├── .github/workflows/     # CI includes skill testing
├── README.md              # Updated to mention skills
└── SKILLS.md              # Skills documentation
```

---

**Result: Your team has AI-powered interface generation integrated directly into your development workflow!** 🚀