/* @ds-bundle: {"format":4,"namespace":"NenoUIDesignSystem_c1430e","components":[{"name":"NAlert","sourcePath":"components/NAlert/NAlert.jsx"},{"name":"NButton","sourcePath":"components/NButton/NButton.jsx"},{"name":"NHeading","sourcePath":"components/NHeading/NHeading.jsx"},{"name":"NText","sourcePath":"components/NText/NText.jsx"}],"sourceHashes":{"components/NAlert/NAlert.jsx":"bac3a74f8a88","components/NButton/NButton.jsx":"c3413bfd9725","components/NHeading/NHeading.jsx":"4e769e8309e8","components/NText/NText.jsx":"a85895b3a77f","ui_kits/web/AppShell.jsx":"01d4cac3cc97","ui_kits/web/Icons.jsx":"afa6d5063696","ui_kits/web/Screens.jsx":"1e81a3ca6a4e","ui_kits/web/n-alert.jsx":"a2a643892d7c","ui_kits/web/n-button.jsx":"791eb28f305c","ui_kits/web/n-text.jsx":"3296bf5414ac"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.NenoUIDesignSystem_c1430e = window.NenoUIDesignSystem_c1430e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/NAlert/NAlert.jsx
try { (() => {
const {
  useState
} = React;
const VARIANTS = {
  neutral: {
    border: '#d7d9e2',
    bg: '#f9f9fc',
    fg: '#030a22',
    desc: '#5e637b',
    iconBg: '#f9f9fc'
  },
  info: {
    border: '#c2d0ff',
    bg: '#eef2fe',
    fg: '#4050bb',
    desc: '#4050bb',
    iconBg: 'transparent'
  },
  success: {
    border: '#a9deca',
    bg: '#f3fbf8',
    fg: '#1b6e55',
    desc: '#1b6e55',
    iconBg: 'transparent'
  },
  warning: {
    border: '#f3d673',
    bg: '#fefbe9',
    fg: '#ab6400',
    desc: '#ab6400',
    iconBg: '#fefbe9'
  },
  error: {
    border: '#fcbdb1',
    bg: '#fef8f7',
    fg: '#cd3924',
    desc: '#cd3924',
    iconBg: 'transparent'
  }
};
const PATHS = {
  success: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4 12 14.01l-3-3'],
  warning: ['M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', 'M12 9v4M12 17h.01'],
  error: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M15 9l-6 6M9 9l6 6'],
  info: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 16v-4M12 8h.01']
};
function icon(variant, size) {
  const d = PATHS[variant] || PATHS.info;
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  }, d.map((p, i) => React.createElement('path', {
    key: i,
    d: p
  })));
}

/** Notification banner with icon, title, optional description, CTA, and dismiss button. */
function NAlert({
  title,
  description,
  variant = 'neutral',
  callToAction,
  dismissible = false,
  onDismiss
}) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  const v = VARIANTS[variant] || VARIANTS.neutral;
  const dismissBtn = dismissible && React.createElement('button', {
    key: 'x',
    onClick: () => {
      setVisible(false);
      if (onDismiss) onDismiss();
    },
    'aria-label': 'Dismiss',
    style: {
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      padding: 0,
      borderRadius: 8,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: '#8f8e91'
    }
  }, React.createElement('svg', {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round'
  }, React.createElement('path', {
    d: 'M18 6L6 18M6 6l12 12'
  })));
  const cta = callToAction && React.createElement('button', {
    key: 'cta',
    onClick: callToAction.onPress,
    style: {
      flexShrink: 0,
      padding: '8px 12px',
      borderRadius: 8,
      border: '1px solid #d7d9e2',
      background: '#fff',
      color: '#030a22',
      fontFamily: 'inherit',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer'
    }
  }, callToAction.label);
  return React.createElement('figure', {
    'data-component': 'NAlert',
    style: {
      margin: 0
    }
  }, React.createElement('div', {
    role: 'alert',
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 12,
      borderRadius: 14,
      border: '1px solid ' + v.border,
      background: v.bg,
      color: v.fg,
      boxShadow: '0 12px 16px -4px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.03), 0 2px 2px -1px rgba(0,0,0,0.04)',
      fontFamily: "'Inter', -apple-system, system-ui, sans-serif"
    }
  }, [React.createElement('div', {
    key: 'b',
    style: {
      display: 'flex',
      flex: 1,
      minWidth: 0,
      alignItems: 'center',
      gap: 4
    }
  }, [React.createElement('div', {
    key: 'i',
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 40,
      height: 40,
      borderRadius: 8,
      background: v.iconBg
    }
  }, icon(variant, 20)), React.createElement('div', {
    key: 't',
    style: {
      display: 'flex',
      flex: 1,
      minWidth: 0,
      flexWrap: 'wrap',
      alignItems: 'baseline',
      columnGap: 6,
      rowGap: 2
    }
  }, [React.createElement('figcaption', {
    key: 'ti',
    style: {
      fontSize: 14,
      fontWeight: 600,
      lineHeight: 1.5
    }
  }, title), description ? React.createElement('span', {
    key: 'd',
    style: {
      fontSize: 14,
      fontWeight: 400,
      lineHeight: 1.5,
      color: v.desc
    }
  }, description) : null])]), cta, dismissBtn]));
}
Object.assign(__ds_scope, { NAlert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/NAlert/NAlert.jsx", error: String((e && e.message) || e) }); }

// components/NButton/NButton.jsx
try { (() => {
const {
  useState
} = React;
const VARIANTS = {
  primary: {
    base: {
      background: '#1c2024',
      color: '#fcfcfd'
    },
    hover: {
      background: 'rgba(28,32,36,0.9)'
    },
    active: {
      background: 'rgba(28,32,36,0.8)'
    },
    disabled: {
      background: 'rgba(0,6,46,0.06)',
      color: 'rgba(0,6,46,0.27)'
    },
    loading: {
      background: '#d7d9e2',
      color: '#737276'
    }
  },
  secondary: {
    base: {
      background: 'transparent',
      color: '#1c2024',
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.20)'
    },
    hover: {
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.27)'
    },
    active: {
      background: 'rgba(0,6,46,0.06)',
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.27)'
    },
    disabled: {
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.15)',
      color: 'rgba(0,6,46,0.27)'
    },
    loading: {
      background: '#f9f9fc',
      color: '#8f8e91',
      boxShadow: 'none'
    }
  },
  destructive: {
    base: {
      background: '#dc3e42',
      color: '#fff'
    },
    hover: {
      background: '#ce2c31'
    },
    active: {
      background: '#ce2c31'
    },
    disabled: {
      background: '#fdbdbe',
      color: 'rgba(255,255,255,0.7)'
    },
    loading: {
      background: '#d7d9e2',
      color: '#737276'
    }
  },
  ghost: {
    base: {
      background: 'transparent',
      color: '#525252'
    },
    hover: {
      color: '#404040',
      fontWeight: 600
    },
    active: {
      color: '#525252',
      fontWeight: 500
    },
    disabled: {
      color: '#d4d4d4',
      fontWeight: 600
    },
    loading: {
      color: '#8f8e91'
    }
  }
};
const SIZES = {
  sm: {
    fontSize: 14,
    lineHeight: 1.43,
    gap: 8,
    padding: '6px 12px'
  },
  md: {
    fontSize: 16,
    lineHeight: 1.5,
    gap: 12,
    padding: '8px 16px'
  },
  lg: {
    fontSize: 16,
    lineHeight: 1.5,
    gap: 12,
    padding: '12px 24px'
  }
};

/** Button with primary, secondary, destructive, and ghost variants. Closed for style overrides — use variant and size props. */
function NButton({
  label,
  variant = 'primary',
  size = 'sm',
  leftIcon,
  rightIcon,
  full = false,
  loading = false,
  disabled = false,
  type = 'button',
  onPress,
  ariaLabel,
  href
}) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.sm;
  const inactive = disabled || loading;
  const state = inactive ? v.disabled : pressed ? {
    ...v.hover,
    ...v.active
  } : hover ? v.hover : {};
  const style = {
    fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    borderRadius: 12,
    fontWeight: 500,
    cursor: inactive ? 'not-allowed' : 'pointer',
    transition: 'background-color 150ms, color 150ms, box-shadow 150ms',
    width: full ? '100%' : variant === 'ghost' ? 'fit-content' : undefined,
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    gap: s.gap,
    padding: variant === 'ghost' ? 0 : s.padding,
    ...v.base,
    ...state,
    ...(loading ? {
      ...v.loading,
      pointerEvents: 'none'
    } : {})
  };
  const spinner = React.createElement('svg', {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    style: {
      animation: 'nbtn-spin .7s linear infinite'
    }
  }, React.createElement('path', {
    d: 'M21 12a9 9 0 1 1-6.219-8.56'
  }));
  const left = loading && (leftIcon != null || rightIcon == null) ? spinner : leftIcon;
  const right = loading && rightIcon != null && leftIcon == null ? spinner : rightIcon;
  const handlers = {
    onMouseEnter: () => !inactive && setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPressed(false);
    },
    onMouseDown: () => !inactive && setPressed(true),
    onMouseUp: () => setPressed(false),
    onClick: inactive ? undefined : onPress
  };
  const content = [left, label != null ? React.createElement('span', {
    key: 'l',
    style: loading ? {
      opacity: 0.7
    } : undefined
  }, label) : null, right];
  if (href != null && !inactive) {
    return React.createElement('a', {
      'data-component': 'NButton',
      href,
      'aria-label': ariaLabel,
      style,
      ...handlers
    }, content);
  }
  return React.createElement('button', {
    'data-component': 'NButton',
    type,
    disabled: inactive,
    'aria-label': ariaLabel,
    'aria-busy': loading || undefined,
    style,
    ...handlers
  }, content);
}
Object.assign(__ds_scope, { NButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/NButton/NButton.jsx", error: String((e && e.message) || e) }); }

// components/NHeading/NHeading.jsx
try { (() => {
const SIZES = {
  h1: {
    fontSize: 28,
    fontWeight: 400,
    lineHeight: 1.28
  },
  h2: {
    fontSize: 28,
    fontWeight: 300,
    lineHeight: 1.28
  },
  h3: {
    fontSize: 20,
    fontWeight: 500,
    lineHeight: 1.28
  },
  h4: {
    fontSize: 20,
    fontWeight: 600,
    lineHeight: 1.28
  },
  h5: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.28
  },
  h6: {
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 1.28
  }
};

/** Semantic heading with independent visual styling. Renders h1–h6 or span (level="none"), in Uncut Sans. */
function NHeading({
  children,
  level = 1,
  variant,
  color,
  align
}) {
  const resolved = variant || (level === 'none' ? 'h1' : 'h' + level);
  const v = SIZES[resolved] || SIZES.h1;
  const Tag = level === 'none' ? 'span' : 'h' + level;
  return React.createElement(Tag, {
    'data-component': 'NHeading',
    style: {
      fontFamily: "'Uncut Sans', 'Inter', -apple-system, system-ui, sans-serif",
      margin: 0,
      color,
      textAlign: align,
      ...v
    }
  }, children);
}
Object.assign(__ds_scope, { NHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/NHeading/NHeading.jsx", error: String((e && e.message) || e) }); }

// components/NText/NText.jsx
try { (() => {
const VARIANTS = {
  semibold: {
    fontSize: 16,
    fontWeight: 600,
    lineHeight: 1.5
  },
  medium: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.5
  },
  regular: {
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 1.5
  },
  light: {
    fontSize: 16,
    fontWeight: 300,
    lineHeight: 1.5
  },
  smallSemibold: {
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.5
  },
  smallMedium: {
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.5
  },
  smallRegular: {
    fontSize: 14,
    fontWeight: 400,
    lineHeight: 1.5
  },
  smallLight: {
    fontSize: 14,
    fontWeight: 300,
    lineHeight: 1.5
  }
};

/** Body text with typographic variants. Renders a p by default or span when specified, in Inter. */
function NText({
  children,
  variant = 'regular',
  as = 'p',
  color,
  align
}) {
  const v = VARIANTS[variant] || VARIANTS.regular;
  return React.createElement(as, {
    'data-component': 'NText',
    style: {
      fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
      margin: 0,
      color,
      textAlign: align,
      ...v
    }
  }, children);
}
Object.assign(__ds_scope, { NText });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/NText/NText.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/AppShell.jsx
try { (() => {
// Composite UI kit components: app shell + screens used in index.html.
const {
  useState: useAppState
} = React;

// ---- Sidebar -----------------------------------------------------------------
function Sidebar({
  activeKey,
  onSelect
}) {
  const items = [{
    key: 'home',
    label: 'Home',
    icon: Icons.Layers
  }, {
    key: 'inbox',
    label: 'Inbox',
    icon: Icons.Inbox,
    badge: 3
  }, {
    key: 'projects',
    label: 'Projects',
    icon: Icons.Folder
  }, {
    key: 'billing',
    label: 'Billing',
    icon: Icons.CreditCard
  }, {
    key: 'settings',
    label: 'Settings',
    icon: Icons.Settings
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 240,
      flexShrink: 0,
      background: '#fff',
      borderRight: '1px solid #e8e8ec',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 12px',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 8px 18px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Uncut Sans', sans-serif",
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: '-0.02em',
      color: '#030a22',
      display: 'inline-flex',
      alignItems: 'baseline'
    }
  }, "neno", /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: '#4c5fcb',
      marginLeft: 3
    }
  }))), items.map(it => {
    const active = it.key === activeKey;
    return /*#__PURE__*/React.createElement("button", {
      key: it.key,
      onClick: () => onSelect(it.key),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 10px',
        borderRadius: 8,
        border: 'none',
        background: active ? '#eef2fe' : 'transparent',
        color: active ? '#3a4aa8' : '#62646f',
        fontFamily: "'Inter', sans-serif",
        fontSize: 14,
        fontWeight: active ? 500 : 400,
        cursor: 'pointer',
        textAlign: 'left'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex'
      }
    }, it.icon(16)), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, it.label), it.badge && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 600,
        background: '#4c5fcb',
        color: '#fff',
        padding: '1px 6px',
        borderRadius: 10
      }
    }, it.badge));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 8px',
      borderRadius: 8,
      borderTop: '1px solid #eff0f5'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: '#4c5fcb',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 600
    }
  }, "AM"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(NText, {
    variant: "smallSemibold"
  }, "Ari Moreno"), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, "ari@neno.co"))));
}

// ---- Topbar ------------------------------------------------------------------
function Topbar({
  title,
  subtitle,
  onLogout
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '20px 32px',
      borderBottom: '1px solid #e8e8ec',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(NHeading, {
    level: 1,
    variant: "h2"
  }, title), subtitle && /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: '#fff',
      border: '1px solid #d7d9e2',
      borderRadius: 8,
      padding: '6px 10px',
      minWidth: 220,
      color: '#8f8e91',
      fontFamily: "'Inter', sans-serif",
      fontSize: 14
    }
  }, Icons.Search(14), " ", /*#__PURE__*/React.createElement("span", null, "Search\u2026"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: "'SFMono-Regular', monospace",
      fontSize: 11,
      color: '#8f8e91',
      padding: '1px 5px',
      borderRadius: 4,
      background: '#eff0f5'
    }
  }, "\u2318K")), /*#__PURE__*/React.createElement("button", {
    onClick: onLogout,
    "aria-label": "Notifications",
    style: {
      width: 36,
      height: 36,
      borderRadius: 8,
      border: '1px solid #d7d9e2',
      background: '#fff',
      cursor: 'pointer',
      color: '#62646f',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Icons.Bell(16)));
}

// ---- Card --------------------------------------------------------------------
function Card({
  children,
  padding = 24,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid #d7d9e2',
      borderRadius: 12,
      padding,
      boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
      ...style
    }
  }, children);
}

// ---- Stat --------------------------------------------------------------------
function Stat({
  label,
  value,
  delta
}) {
  return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontFamily: "'Uncut Sans', sans-serif",
      fontSize: 32,
      fontWeight: 400,
      color: '#030a22',
      lineHeight: 1.1
    }
  }, value), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: '#179877',
      fontSize: 13,
      fontFamily: "'Inter', sans-serif"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12
    }
  }, "\u25B2"), " ", delta));
}

// ---- Field & TextInput -------------------------------------------------------
function TextInput({
  value,
  onChange,
  placeholder,
  type = 'text'
}) {
  const [focused, setFocused] = useAppState(false);
  return /*#__PURE__*/React.createElement("input", {
    type: type,
    value: value || '',
    onChange: onChange ? e => onChange(e.target.value) : undefined,
    placeholder: placeholder,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '10px 12px',
      borderRadius: 8,
      border: '1px solid #d7d9e2',
      background: '#fff',
      fontFamily: "'Inter', sans-serif",
      fontSize: 14,
      color: '#030a22',
      outline: focused ? '2px solid #0588f0' : 'none',
      outlineOffset: 2
    }
  });
}
function Field({
  label,
  hint,
  children
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(NText, {
    variant: "smallSemibold"
  }, label), children, hint && /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, hint));
}
window.Sidebar = Sidebar;
window.Topbar = Topbar;
window.Card = Card;
window.Stat = Stat;
window.TextInput = TextInput;
window.Field = Field;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/Icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Lucide icons used in the UI kit, inlined as small React components.
const ICON_STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};
const Icon = (size, paths) => /*#__PURE__*/React.createElement("svg", _extends({
  width: size,
  height: size,
  viewBox: "0 0 24 24"
}, ICON_STROKE), paths);
const Icons = {
  Plus: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }))),
  ArrowRight: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 5l7 7-7 7"
  }))),
  Download: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 10l5 5 5-5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 15V3"
  }))),
  Search: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  }))),
  Settings: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
  }))),
  Bell: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.73 21a2 2 0 0 1-3.46 0"
  }))),
  User: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "7",
    r: "4"
  }))),
  Folder: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
  }))),
  Inbox: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M22 12h-6l-2 3h-4l-2-3H2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
  }))),
  Layers: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
    points: "12 2 2 7 12 12 22 7 12 2"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "2 17 12 22 22 17"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "2 12 12 17 22 12"
  }))),
  CreditCard: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "5",
    width: "20",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "10",
    x2: "22",
    y2: "10"
  }))),
  Check: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M20 6L9 17l-5-5"
  }))),
  ChevronDown: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }))),
  ChevronRight: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M9 18l6-6-6-6"
  }))),
  ExternalLink: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "15 3 21 3 21 9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "10",
    y1: "14",
    x2: "21",
    y2: "3"
  }))),
  Sparkles: (s = 16) => Icon(s, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"
  })))
};
window.Icons = Icons;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/Icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/Screens.jsx
try { (() => {
// Screens used by the click-thru prototype.
const {
  useState: useScreenState
} = React;

// ---- Login screen ------------------------------------------------------------
function LoginScreen({
  onSubmit
}) {
  const [email, setEmail] = useScreenState('ari@neno.co');
  const [password, setPassword] = useScreenState('••••••••');
  const [loading, setLoading] = useScreenState(false);
  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSubmit?.();
    }, 700);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#eff0f5',
      padding: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 400
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Uncut Sans', sans-serif",
      fontWeight: 700,
      fontSize: 32,
      letterSpacing: '-0.02em',
      color: '#030a22',
      display: 'inline-flex',
      alignItems: 'baseline'
    }
  }, "neno", /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: '#4c5fcb',
      marginLeft: 4
    }
  }))), /*#__PURE__*/React.createElement(Card, {
    padding: 32
  }, /*#__PURE__*/React.createElement(NHeading, {
    level: 1,
    variant: "h3",
    align: "center"
  }, "Sign in to your account"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4
    }
  }), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b",
    align: "center"
  }, "Welcome back. Use your work email."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Email"
  }, /*#__PURE__*/React.createElement(TextInput, {
    value: email,
    onChange: setEmail,
    placeholder: "you@company.com",
    type: "email"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Password"
  }, /*#__PURE__*/React.createElement(TextInput, {
    value: password,
    onChange: setPassword,
    type: "password"
  })), /*#__PURE__*/React.createElement(NButton, {
    label: "Continue",
    variant: "primary",
    size: "md",
    full: true,
    loading: loading,
    onPress: submit,
    rightIcon: !loading ? Icons.ArrowRight(16) : undefined
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      margin: '20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: '#e8e8ec'
    }
  }), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#8f8e91"
  }, "or"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: '#e8e8ec'
    }
  })), /*#__PURE__*/React.createElement(NButton, {
    label: "Continue with SSO",
    variant: "secondary",
    size: "md",
    full: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(NButton, {
    label: "Create an account",
    variant: "ghost",
    size: "sm"
  }))));
}

// ---- Home screen -------------------------------------------------------------
function HomeScreen({
  showAlert,
  onDismissAlert,
  onGoBilling
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, showAlert && /*#__PURE__*/React.createElement(NAlert, {
    variant: "warning",
    title: "Plan limit approaching.",
    description: "You've used 92% of your monthly allowance.",
    callToAction: {
      label: 'Upgrade',
      onPress: onGoBilling
    },
    dismissible: true,
    onDismiss: onDismissAlert
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "Active projects",
    value: "12",
    delta: "+2 this week"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "Members",
    value: "38",
    delta: "+4 this month"
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "API calls",
    value: "2.4M",
    delta: "+18%"
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NHeading, {
    level: 2,
    variant: "h4"
  }, "Recent activity"), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, "Updates from your team across all projects.")), /*#__PURE__*/React.createElement(NButton, {
    label: "View all",
    variant: "ghost",
    size: "sm",
    rightIcon: Icons.ChevronRight(14)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, [{
    who: 'Maya Chen',
    what: 'merged a pull request in',
    proj: 'web-app',
    when: '12 min ago'
  }, {
    who: 'Jonas Park',
    what: 'opened a new issue in',
    proj: 'docs',
    when: '1 hour ago'
  }, {
    who: 'Sara Khoury',
    what: 'deployed',
    proj: 'api',
    when: '3 hours ago'
  }, {
    who: 'Ben Liu',
    what: 'commented on',
    proj: 'design-system',
    when: 'Yesterday'
  }].map((row, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 0',
      borderTop: i === 0 ? 'none' : '1px solid #eff0f5'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: '#eef2fe',
      color: '#3a4aa8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 600
    }
  }, row.who.split(' ').map(s => s[0]).join('')), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular"
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 600
    }
  }, row.who), " ", row.what, ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'SFMono-Regular', monospace",
      color: '#3a4aa8'
    }
  }, row.proj))), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#8f8e91"
  }, row.when))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(NHeading, {
    level: 2,
    variant: "h4"
  }, "Quick actions"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 12
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(NButton, {
    label: "New project",
    variant: "primary",
    size: "sm",
    leftIcon: Icons.Plus(14)
  }), /*#__PURE__*/React.createElement(NButton, {
    label: "Invite teammate",
    variant: "secondary",
    size: "sm"
  }), /*#__PURE__*/React.createElement(NButton, {
    label: "Documentation",
    variant: "secondary",
    size: "sm",
    rightIcon: Icons.ExternalLink(14)
  }), /*#__PURE__*/React.createElement(NButton, {
    label: "What's new",
    variant: "ghost",
    size: "sm",
    rightIcon: Icons.Sparkles(14)
  }))));
}

// ---- Billing screen ----------------------------------------------------------
function BillingScreen({
  onUpgraded
}) {
  const [selected, setSelected] = useScreenState('pro');
  const [confirming, setConfirming] = useScreenState(false);
  const [done, setDone] = useScreenState(false);
  const plans = [{
    id: 'starter',
    name: 'Starter',
    price: '$0',
    per: '/ month',
    features: ['1 project', '5 members', 'Community support']
  }, {
    id: 'pro',
    name: 'Pro',
    price: '$24',
    per: '/ user / month',
    features: ['Unlimited projects', 'SSO + audit log', 'Priority support'],
    highlight: true
  }, {
    id: 'team',
    name: 'Team',
    price: 'Custom',
    per: '',
    features: ['Custom limits', 'Dedicated CSM', 'On-premise option']
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, done && /*#__PURE__*/React.createElement(NAlert, {
    variant: "success",
    title: "Your changes have been saved.",
    description: "You're now on the Pro plan.",
    dismissible: true,
    onDismiss: () => setDone(false)
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NHeading, {
    level: 2,
    variant: "h3"
  }, "Choose a plan"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4
    }
  }), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, "Switch plans any time. Changes prorate to the day.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16
    }
  }, plans.map(p => {
    const active = p.id === selected;
    return /*#__PURE__*/React.createElement("button", {
      key: p.id,
      onClick: () => setSelected(p.id),
      style: {
        textAlign: 'left',
        cursor: 'pointer',
        background: '#fff',
        border: active ? '2px solid #4c5fcb' : '1px solid #d7d9e2',
        borderRadius: 12,
        padding: active ? 23 : 24,
        boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        fontFamily: 'inherit',
        position: 'relative'
      }
    }, p.highlight && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 12,
        right: 12,
        fontSize: 11,
        fontWeight: 600,
        color: '#3a4aa8',
        background: '#eef2fe',
        padding: '2px 8px',
        borderRadius: 10,
        fontFamily: "'Inter', sans-serif"
      }
    }, "Most popular"), /*#__PURE__*/React.createElement(NHeading, {
      level: 3,
      variant: "h4"
    }, p.name), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        display: 'flex',
        alignItems: 'baseline',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'Uncut Sans', sans-serif",
        fontSize: 28,
        fontWeight: 400,
        color: '#030a22'
      }
    }, p.price), p.per && /*#__PURE__*/React.createElement(NText, {
      as: "span",
      variant: "smallRegular",
      color: "#5e637b"
    }, p.per)), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 12
      }
    }), p.features.map(f => /*#__PURE__*/React.createElement("div", {
      key: f,
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        padding: '4px 0',
        color: '#5e637b'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#179877',
        display: 'inline-flex'
      }
    }, Icons.Check(14)), /*#__PURE__*/React.createElement(NText, {
      as: "span",
      variant: "smallRegular"
    }, f))));
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(NHeading, {
    level: 3,
    variant: "h4"
  }, "Payment method"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4
    }
  }), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, "Visa ending in 4242 \xB7 expires 09 / 2027")), /*#__PURE__*/React.createElement(NButton, {
    label: "Update card",
    variant: "secondary",
    size: "sm"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(NButton, {
    label: "Cancel",
    variant: "ghost",
    size: "md"
  }), /*#__PURE__*/React.createElement(NButton, {
    label: confirming ? 'Confirming…' : `Switch to ${plans.find(p => p.id === selected).name}`,
    variant: "primary",
    size: "md",
    loading: confirming,
    onPress: () => {
      setConfirming(true);
      setTimeout(() => {
        setConfirming(false);
        setDone(true);
        onUpgraded?.();
      }, 900);
    }
  })));
}

// ---- Settings screen ---------------------------------------------------------
function SettingsScreen() {
  const [name, setName] = useScreenState('Ari Moreno');
  const [email, setEmail] = useScreenState('ari@neno.co');
  const [saved, setSaved] = useScreenState(false);
  const [saving, setSaving] = useScreenState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      maxWidth: 720
    }
  }, saved && /*#__PURE__*/React.createElement(NAlert, {
    variant: "success",
    title: "Profile updated.",
    dismissible: true,
    onDismiss: () => setSaved(false)
  }), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(NHeading, {
    level: 2,
    variant: "h3"
  }, "Profile"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4
    }
  }), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, "Update how your name and email appear to your team."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Full name"
  }, /*#__PURE__*/React.createElement(TextInput, {
    value: name,
    onChange: setName
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Email",
    hint: "Used for sign-in and notifications."
  }, /*#__PURE__*/React.createElement(TextInput, {
    value: email,
    onChange: setEmail,
    type: "email"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(NButton, {
    label: "Cancel",
    variant: "ghost",
    size: "sm"
  }), /*#__PURE__*/React.createElement(NButton, {
    label: saving ? 'Saving…' : 'Save changes',
    variant: "primary",
    size: "sm",
    loading: saving,
    onPress: () => {
      setSaving(true);
      setTimeout(() => {
        setSaving(false);
        setSaved(true);
      }, 600);
    }
  }))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(NHeading, {
    level: 3,
    variant: "h4",
    color: "#cd3924"
  }, "Delete account"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4
    }
  }), /*#__PURE__*/React.createElement(NText, {
    variant: "smallRegular",
    color: "#5e637b"
  }, "Permanently remove your account and all associated data.")), /*#__PURE__*/React.createElement(NButton, {
    label: "Delete account",
    variant: "destructive",
    size: "sm"
  }))));
}
window.LoginScreen = LoginScreen;
window.HomeScreen = HomeScreen;
window.BillingScreen = BillingScreen;
window.SettingsScreen = SettingsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/Screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/n-alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// NAlert recreation.
const {
  useState: useAlertState
} = React;
const NALERT_VARIANTS = {
  neutral: {
    border: '#d7d9e2',
    bg: '#f9f9fc',
    fg: '#030a22',
    descColor: '#5e637b',
    iconBg: '#f9f9fc'
  },
  info: {
    border: '#c2d0ff',
    bg: '#eef2fe',
    fg: '#4050bb',
    descColor: '#4050bb',
    iconBg: 'transparent'
  },
  success: {
    border: '#a9deca',
    bg: '#f3fbf8',
    fg: '#1b6e55',
    descColor: '#1b6e55',
    iconBg: 'transparent'
  },
  warning: {
    border: '#f3d673',
    bg: '#fefbe9',
    fg: '#ab6400',
    descColor: '#ab6400',
    iconBg: '#fefbe9'
  },
  error: {
    border: '#fcbdb1',
    bg: '#fef8f7',
    fg: '#cd3924',
    descColor: '#cd3924',
    iconBg: 'transparent'
  }
};
function AlertIcon({
  variant
}) {
  const stroke = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  switch (variant) {
    case 'success':
      return /*#__PURE__*/React.createElement("svg", _extends({
        width: "20",
        height: "20",
        viewBox: "0 0 24 24"
      }, stroke), /*#__PURE__*/React.createElement("path", {
        d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M22 4 12 14.01l-3-3"
      }));
    case 'warning':
      return /*#__PURE__*/React.createElement("svg", _extends({
        width: "20",
        height: "20",
        viewBox: "0 0 24 24"
      }, stroke), /*#__PURE__*/React.createElement("path", {
        d: "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 9v4M12 17h.01"
      }));
    case 'error':
      return /*#__PURE__*/React.createElement("svg", _extends({
        width: "20",
        height: "20",
        viewBox: "0 0 24 24"
      }, stroke), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M15 9l-6 6M9 9l6 6"
      }));
    default:
      // info, neutral
      return /*#__PURE__*/React.createElement("svg", _extends({
        width: "20",
        height: "20",
        viewBox: "0 0 24 24"
      }, stroke), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 16v-4M12 8h.01"
      }));
  }
}
function NAlert({
  title,
  description,
  variant = 'neutral',
  callToAction,
  dismissible,
  onDismiss
}) {
  const [visible, setVisible] = useAlertState(true);
  if (!visible) return null;
  const v = NALERT_VARIANTS[variant];
  const dismiss = () => {
    setVisible(false);
    onDismiss?.();
  };
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 12,
      borderRadius: 14,
      border: `1px solid ${v.border}`,
      background: v.bg,
      color: v.fg,
      boxShadow: '0 12px 16px -4px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.03), 0 2px 2px -1px rgba(0,0,0,0.04)',
      fontFamily: "'Inter', -apple-system, system-ui, sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flex: 1,
      minWidth: 0,
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 40,
      height: 40,
      borderRadius: 8,
      background: v.iconBg
    }
  }, /*#__PURE__*/React.createElement(AlertIcon, {
    variant: variant
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flex: 1,
      minWidth: 0,
      flexWrap: 'wrap',
      alignItems: 'baseline',
      columnGap: 6,
      rowGap: 2
    }
  }, /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      lineHeight: 1.5
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 400,
      lineHeight: 1.5,
      color: v.descColor
    }
  }, description))), callToAction && /*#__PURE__*/React.createElement("button", {
    onClick: callToAction.onPress,
    style: {
      flexShrink: 0,
      padding: '8px 12px',
      borderRadius: 8,
      border: '1px solid #d7d9e2',
      background: '#fff',
      color: '#030a22',
      fontFamily: 'inherit',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer'
    }
  }, callToAction.label), dismissible && /*#__PURE__*/React.createElement("button", {
    onClick: dismiss,
    "aria-label": "Dismiss",
    style: {
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      padding: 0,
      borderRadius: 8,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: '#8f8e91'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6L6 18M6 6l12 12"
  })))));
}
window.NAlert = NAlert;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/n-alert.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/n-button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// NButton recreation — pixel-faithful to @neno-pkg/ui's NButton.
// Closed for style overrides; compose via variant + size.
const {
  useState
} = React;
const NBUTTON_VARIANTS = {
  primary: {
    base: {
      background: '#1c2024',
      color: '#fcfcfd',
      border: 'none'
    },
    hover: {
      background: 'rgba(28,32,36,0.9)'
    },
    active: {
      background: 'rgba(28,32,36,0.8)'
    },
    disabled: {
      background: 'rgba(0,6,46,0.06)',
      color: 'rgba(0,6,46,0.27)'
    }
  },
  secondary: {
    base: {
      background: 'transparent',
      color: '#1c2024',
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.20)'
    },
    hover: {
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.27)'
    },
    active: {
      background: 'rgba(0,6,46,0.06)',
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.27)'
    },
    disabled: {
      boxShadow: 'inset 0 0 0 1px rgba(0,6,46,0.15)',
      color: 'rgba(0,6,46,0.27)'
    }
  },
  destructive: {
    base: {
      background: '#dc3e42',
      color: '#fff',
      border: 'none'
    },
    hover: {
      background: '#ce2c31'
    },
    active: {
      background: '#ce2c31'
    },
    disabled: {
      background: '#fdbdbe',
      color: 'rgba(255,255,255,0.7)'
    }
  },
  ghost: {
    base: {
      background: 'transparent',
      color: '#525252',
      border: 'none',
      padding: 0
    },
    hover: {
      color: '#404040',
      fontWeight: 600
    },
    active: {
      color: '#525252',
      fontWeight: 500
    },
    disabled: {
      color: '#d4d4d4',
      fontWeight: 600
    }
  }
};
const NBUTTON_SIZES = {
  sm: {
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.43,
    gap: 8,
    padding: '6px 12px'
  },
  md: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.5,
    gap: 12,
    padding: '8px 16px'
  },
  lg: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.5,
    gap: 12,
    padding: '12px 24px'
  }
};
function Spinner({
  size = 16
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      animation: 'nb-spin .7s linear infinite'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21 12a9 9 0 1 1-6.219-8.56"
  }));
}
function NButton({
  label,
  variant = 'primary',
  size = 'sm',
  leftIcon,
  rightIcon,
  full,
  loading,
  disabled,
  onPress,
  href,
  ariaLabel,
  type = 'button'
}) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const v = NBUTTON_VARIANTS[variant];
  const s = NBUTTON_SIZES[size];
  const isInactive = disabled || loading;

  // Ghost variant has zero padding (link-style).
  const padding = variant === 'ghost' ? 0 : s.padding;
  const stateStyle = isInactive ? v.disabled : pressed ? {
    ...v.hover,
    ...v.active
  } : hover ? v.hover : {};
  const loadingStyle = loading ? loadingStylesFor(variant) : {};
  const style = {
    fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    cursor: isInactive ? 'not-allowed' : 'pointer',
    transition: 'background-color 150ms, color 150ms, box-shadow 150ms',
    border: 'none',
    width: full ? '100%' : variant === 'ghost' ? 'fit-content' : undefined,
    fontSize: s.fontSize,
    fontWeight: s.fontWeight,
    lineHeight: s.lineHeight,
    gap: s.gap,
    padding,
    ...v.base,
    ...stateStyle,
    ...loadingStyle
  };
  const spinner = /*#__PURE__*/React.createElement(Spinner, {
    size: 16
  });
  const resolvedLeft = loading && (leftIcon != null || rightIcon == null) ? spinner : leftIcon;
  const resolvedRight = loading && rightIcon != null && leftIcon == null ? spinner : rightIcon;
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, resolvedLeft, label != null && /*#__PURE__*/React.createElement("span", {
    style: loading ? {
      opacity: 0.7
    } : undefined
  }, label), resolvedRight);
  const handlers = {
    onMouseEnter: () => !isInactive && setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPressed(false);
    },
    onMouseDown: () => !isInactive && setPressed(true),
    onMouseUp: () => setPressed(false),
    onClick: !isInactive ? onPress : undefined
  };
  if (href && !isInactive) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href,
      "aria-label": ariaLabel,
      style: style
    }, handlers), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: isInactive,
    "aria-label": ariaLabel,
    "aria-busy": loading || undefined,
    style: style
  }, handlers), content);
}
function loadingStylesFor(variant) {
  switch (variant) {
    case 'primary':
    case 'destructive':
      return {
        background: '#d7d9e2',
        color: '#737276',
        pointerEvents: 'none'
      };
    case 'secondary':
      return {
        background: '#f9f9fc',
        color: '#8f8e91',
        boxShadow: 'none',
        pointerEvents: 'none'
      };
    case 'ghost':
      return {
        color: '#8f8e91',
        pointerEvents: 'none'
      };
  }
}
window.NButton = NButton;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/n-button.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/n-text.jsx
try { (() => {
// NText + NHeading recreations.

const NTEXT_VARIANTS = {
  semibold: {
    fontSize: 16,
    fontWeight: 600,
    lineHeight: 1.5
  },
  medium: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.5
  },
  regular: {
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 1.5
  },
  light: {
    fontSize: 16,
    fontWeight: 300,
    lineHeight: 1.5
  },
  smallSemibold: {
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.5
  },
  smallMedium: {
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.5
  },
  smallRegular: {
    fontSize: 14,
    fontWeight: 400,
    lineHeight: 1.5
  },
  smallLight: {
    fontSize: 14,
    fontWeight: 300,
    lineHeight: 1.5
  }
};
function NText({
  children,
  variant = 'regular',
  as = 'p',
  color,
  align
}) {
  const v = NTEXT_VARIANTS[variant];
  const Tag = as;
  const style = {
    fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
    margin: 0,
    color,
    textAlign: align,
    ...v
  };
  return /*#__PURE__*/React.createElement(Tag, {
    style: style
  }, children);
}
const NHEADING_VARIANTS = {
  h1: {
    fontSize: 28,
    fontWeight: 400,
    lineHeight: 1.28
  },
  h2: {
    fontSize: 28,
    fontWeight: 300,
    lineHeight: 1.28
  },
  h3: {
    fontSize: 20,
    fontWeight: 500,
    lineHeight: 1.28
  },
  h4: {
    fontSize: 20,
    fontWeight: 600,
    lineHeight: 1.28
  },
  h5: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.28
  },
  h6: {
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 1.28
  }
};
function NHeading({
  children,
  level,
  variant,
  color,
  align
}) {
  const resolvedVariant = variant || (level === 'none' ? 'h1' : `h${level}`);
  const v = NHEADING_VARIANTS[resolvedVariant];
  const Tag = level === 'none' ? 'span' : `h${level}`;
  const style = {
    fontFamily: "'Uncut Sans', 'Inter', -apple-system, system-ui, sans-serif",
    margin: 0,
    color,
    textAlign: align,
    ...v
  };
  return /*#__PURE__*/React.createElement(Tag, {
    style: style
  }, children);
}
window.NText = NText;
window.NHeading = NHeading;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/n-text.jsx", error: String((e && e.message) || e) }); }

__ds_ns.NAlert = __ds_scope.NAlert;

__ds_ns.NButton = __ds_scope.NButton;

__ds_ns.NHeading = __ds_scope.NHeading;

__ds_ns.NText = __ds_scope.NText;

})();
