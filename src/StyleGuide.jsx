import { useState } from 'react'
import './StyleGuide.css'
import Button from './components/Button'
import Card from './components/Card'

// ── Primitive color data ──────────────────────────────────────
const primitiveColors = [
  {
    name: 'Neutral',
    key: 'neutral',
    scales: [0, 50, 100, 150, 200, 250, 300, 400, 500, 600, 700, 800, 850, 900, 950],
  },
  {
    name: 'Green',
    key: 'green',
    scales: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: 'Blue',
    key: 'blue',
    scales: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: 'Yellow',
    key: 'yellow',
    scales: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: 'Purple',
    key: 'purple',
    scales: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: 'Pink',
    key: 'pink',
    scales: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
]

// ── Semantic color data ───────────────────────────────────────
const semanticGroups = [
  {
    name: 'bg',
    tokens: ['default', 'surface', 'container', 'container-low', 'inverse', 'brand', 'brand-light'],
  },
  {
    name: 'text',
    tokens: ['primary', 'secondary', 'tertiary', 'disabled', 'inverse', 'brand', 'link'],
  },
  {
    name: 'border',
    tokens: ['default', 'strong', 'brand', 'focus'],
  },
  {
    name: 'brand',
    tokens: ['primary', 'primary-hover', 'primary-active', 'secondary', 'secondary-hover'],
  },
  {
    name: 'on',
    tokens: ['brand'],
  },
  {
    name: 'status',
    tokens: ['success', 'success-bg', 'warning', 'warning-bg', 'error', 'error-bg'],
  },
]

// ── Typography data ───────────────────────────────────────────
const typographyScales = [
  { name: 'display',    size: '64px', lineHeight: '77px',  letterSpacing: '-1.28px' },
  { name: 'heading-lg', size: '48px', lineHeight: '58px',  letterSpacing: '-0.96px' },
  { name: 'heading',    size: '32px', lineHeight: '38px',  letterSpacing: '1.7px'   },
  { name: 'heading-sm', size: '19px', lineHeight: '23px',  letterSpacing: '1.01px'  },
  { name: 'body-lg',    size: '17px', lineHeight: '23px',  letterSpacing: '1.01px'  },
  { name: 'body',       size: '15px', lineHeight: '21px',  letterSpacing: '0.8px'   },
  { name: 'body-sm',    size: '14px', lineHeight: '21px',  letterSpacing: '0.8px'   },
  { name: 'caption',    size: '13px', lineHeight: '18px',  letterSpacing: '0.69px'  },
]

// ── Spacing data ──────────────────────────────────────────────
const spacingScales = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 20, 24, 32]
const spacingValues = {
  1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '20px', 6: '24px', 7: '28px',
  8: '32px', 10: '40px', 12: '48px', 16: '64px', 20: '80px', 24: '96px', 32: '128px',
}

// ── Border Radius data ────────────────────────────────────────
const radiusScales = [
  { name: 'none', value: '0px'    },
  { name: 'sm',   value: '4px'    },
  { name: 'md',   value: '8px'    },
  { name: 'lg',   value: '12px'   },
  { name: 'xl',   value: '16px'   },
  { name: 'full', value: '9999px' },
]

// ── Sub-components ────────────────────────────────────────────
function SectionHeader({ title, description }) {
  return (
    <div className="sg-section-header">
      <h2 className="sg-section-title">{title}</h2>
      {description && <p className="sg-section-desc">{description}</p>}
      <div className="sg-divider" />
    </div>
  )
}

function ColorSwatch({ cssVar, label, border }) {
  return (
    <div className="sg-swatch-wrap">
      <div
        className="sg-swatch"
        style={{
          background: `var(${cssVar})`,
          border: border ? '1px solid var(--color-border-default)' : undefined,
        }}
      />
      <span className="sg-swatch-label">{label}</span>
    </div>
  )
}

function SemanticRow({ group, mode }) {
  return (
    <div className="sg-semantic-row" data-theme={mode}>
      <span className="sg-semantic-mode-label">{mode === 'light' ? 'Light' : 'Dark'}</span>
      {group.tokens.map((token) => {
        const cssVar = `--color-${group.name}-${token}`
        const needsBorder = token.includes('default') || token.includes('inverse') || token === 'brand' && group.name === 'on'
        return (
          <ColorSwatch
            key={token}
            cssVar={cssVar}
            label={token}
            border={needsBorder}
          />
        )
      })}
    </div>
  )
}

// ── Main StyleGuide ───────────────────────────────────────────
export default function StyleGuide() {
  const [theme, setTheme] = useState('light')

  return (
    <div className="sg-root" data-theme={theme}>
      {/* Page Header */}
      <header className="sg-page-header">
        <div className="sg-page-header-inner">
          <div>
            <h1 className="sg-page-title">Foundations</h1>
            <p className="sg-page-subtitle">디자인 시스템의 핵심 토큰 — Colors, Typography, Spacing, Border Radius</p>
          </div>
          <button
            className="sg-theme-toggle"
            onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </header>

      <main className="sg-main">

        {/* ── Colors ── */}
        <section className="sg-section">
          <SectionHeader title="Colors" />

          {/* Primitive */}
          <h3 className="sg-subsection-title">Primitive Colors</h3>
          <div className="sg-primitive-list">
            {primitiveColors.map((palette) => (
              <div key={palette.key} className="sg-palette-row">
                <span className="sg-palette-name">{palette.name}</span>
                <div className="sg-swatch-list">
                  {palette.scales.map((scale) => {
                    const needsBorder = scale === 0 || (palette.key === 'neutral' && scale <= 100)
                    return (
                      <ColorSwatch
                        key={scale}
                        cssVar={`--color-${palette.key}-${scale}`}
                        label={String(scale)}
                        border={needsBorder}
                      />
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Semantic */}
          <h3 className="sg-subsection-title" style={{ marginTop: 'var(--spacing-10)' }}>
            Semantic Colors
          </h3>
          <div className="sg-semantic-list">
            {semanticGroups.map((group) => (
              <div key={group.name} className="sg-semantic-group">
                <span className="sg-semantic-group-name">{group.name}</span>
                <div className="sg-semantic-modes">
                  <SemanticRow group={group} mode="light" />
                  <div className="sg-semantic-divider" />
                  <SemanticRow group={group} mode="dark" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Typography ── */}
        <section className="sg-section">
          <SectionHeader title="Typography" />
          <div className="sg-type-table">
            <div className="sg-type-header">
              <span>Name</span>
              <span>Size / LH / LS</span>
              <span>Medium</span>
              <span>Bold</span>
            </div>
            {typographyScales.map((scale) => (
              <div key={scale.name} className="sg-type-row">
                <div className="sg-type-meta-wrap">
                  <span className="sg-type-name">{scale.name}</span>
                  <span className="sg-type-meta">
                    {scale.size} / {scale.lineHeight} / {scale.letterSpacing}
                  </span>
                </div>
                <p
                  className="sg-type-sample"
                  style={{
                    fontSize: `var(--font-size-${scale.name})`,
                    lineHeight: `var(--line-height-${scale.name})`,
                    letterSpacing: `var(--letter-spacing-${scale.name})`,
                    fontWeight: 'var(--font-weight-medium)',
                  }}
                >
                  The quick brown fox
                </p>
                <p
                  className="sg-type-sample"
                  style={{
                    fontSize: `var(--font-size-${scale.name})`,
                    lineHeight: `var(--line-height-${scale.name})`,
                    letterSpacing: `var(--letter-spacing-${scale.name})`,
                    fontWeight: 'var(--font-weight-bold)',
                  }}
                >
                  The quick brown fox
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Spacing ── */}
        <section className="sg-section">
          <SectionHeader title="Spacing" />
          <div className="sg-spacing-grid">
            {spacingScales.map((key) => (
              <div key={key} className="sg-spacing-item">
                <div className="sg-spacing-bar-wrap">
                  <div
                    className="sg-spacing-bar"
                    style={{ width: spacingValues[key], height: spacingValues[key] }}
                  />
                </div>
                <span className="sg-spacing-label">{spacingValues[key]}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Button ── */}
        <section className="sg-section">
          <SectionHeader title="Button" />

          {/* Variant */}
          <h3 className="sg-subsection-title">Variant</h3>
          <div className="sg-row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>

          {/* Size */}
          <h3 className="sg-subsection-title">Size</h3>
          <div className="sg-row sg-row--align-center">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
          </div>

          {/* Disabled */}
          <h3 className="sg-subsection-title">Disabled</h3>
          <div className="sg-row">
            <Button variant="primary" disabled>Primary</Button>
            <Button variant="secondary" disabled>Secondary</Button>
            <Button variant="outline" disabled>Outline</Button>
            <Button variant="ghost" disabled>Ghost</Button>
          </div>
        </section>

        {/* ── Card ── */}
        <section className="sg-section">
          <SectionHeader title="Card" />
          <div className="sg-row sg-row--align-start">
            <Card variant="default" style={{ width: 280 }}>
              <Card.Label>Default</Card.Label>
              <Card.Title>콘텐츠 제목</Card.Title>
              <Card.Body>카드의 기본 스타일입니다. 배경색으로 surface 토큰을 사용합니다.</Card.Body>
              <Card.Footer>
                <Button variant="outline" size="sm">자세히</Button>
              </Card.Footer>
            </Card>

            <Card variant="outlined" style={{ width: 280 }}>
              <Card.Label>Outlined</Card.Label>
              <Card.Title>콘텐츠 제목</Card.Title>
              <Card.Body>테두리만 있는 카드 스타일입니다. 강조가 필요 없는 정보에 사용합니다.</Card.Body>
              <Card.Footer>
                <Button variant="ghost" size="sm">자세히</Button>
              </Card.Footer>
            </Card>

            <Card variant="brand" style={{ width: 280 }}>
              <Card.Label>Brand</Card.Label>
              <Card.Title>콘텐츠 제목</Card.Title>
              <Card.Body>브랜드 컬러를 활용한 강조 카드입니다. 중요한 콘텐츠에 사용합니다.</Card.Body>
              <Card.Footer>
                <Button variant="primary" size="sm">시작하기</Button>
              </Card.Footer>
            </Card>
          </div>
        </section>

        {/* ── Border Radius ── */}
        <section className="sg-section">
          <SectionHeader title="Border Radius" />
          <div className="sg-radius-row">
            {radiusScales.map((r) => (
              <div key={r.name} className="sg-radius-item">
                <div
                  className="sg-radius-box"
                  style={{ borderRadius: `var(--radius-${r.name})` }}
                />
                <span className="sg-radius-name">{r.name}</span>
                <span className="sg-radius-value">{r.value}</span>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}
