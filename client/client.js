window.__ModuleLoader__.load({
  id: "@wisdoverse/dsh-skills-manager",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const React = require("react");
    const { createElement: h, useCallback, useEffect, useRef, useState } = React;

    const SETTINGS_ROUTE = "/api/skill-manager";
    const MODES = ["auto", "suggest", "off"];
    const MODE_KEYS = { auto: "modeAuto", suggest: "modeSuggest", off: "modeOff" };
    const SOURCE_KEYS = {
      "user-dsh": "sourceUserDsh",
      "user-agents": "sourceUserAgents",
      "project-dsh": "sourceProjectDsh",
      "project-agents": "sourceProjectAgents",
      custom: "sourceCustom",
      bundled: "sourceBundled",
      runtime: "sourceRuntime",
    };
    const EVENT_KEYS = {
      install: "eventInstall",
      update: "eventUpdate",
      "update-error": "eventUpdateError",
      uninstall: "eventUninstall",
      "set-mode": "eventSetMode",
      "set-triggers": "eventSetTriggers",
      "set-hooks": "eventSetHooks",
      "set-config": "eventSetConfig",
    };

    const DICT = {
      zh: {
        nav: "Skill 管理",
        skillsRoot: "Skill 目录",
        workspaceLabel: "项目工作区",
        workspacePath: "工作区路径",
        workspaceEmpty: "显示用户级和内置 Skill",
        workspaceHint: "输入项目路径可查看 .dsh/skills 和 .agents/skills。清空路径可隐藏项目 Skill。",
        enabled: "主动加载",
        enabledHint: "根据对话内容自动加载或建议使用 Skill。",
        disabledHint: "仅手动调用 Skill。",
        maxAuto: "每轮自动加载上限",
        maxAutoHint: "可选 0 到 8 个。超出上限的 Skill 仅作建议。",
        decrease: "降低上限",
        increase: "提高上限",
        update: "更新全部来源",
        updating: "正在更新…",
        refresh: "刷新",
        refreshing: "正在刷新…",
        dismiss: "关闭提示",
        gitUnavailable: "请先安装 Git，再安装或更新来源。",
        installTitle: "从 Git 安装",
        repository: "仓库",
        urlPlaceholder: "owner/repo 或 Git 仓库地址",
        refLabel: "分支或标签（可选）",
        installBtn: "安装",
        installing: "正在安装…",
        installHint: "请只安装可信来源。DSH 可以运行 Codex 或 Claude 插件在仓库中声明的 Node.js 钩子。",
        modeLabel: "加载模式",
        modeAuto: "自动加载",
        modeSuggest: "建议加载",
        modeOff: "关闭",
        triggerLabel: "自定义触发词",
        triggerPlaceholder: "用英文逗号分隔，正则以 re: 开头",
        declaredTriggers: "Skill 声明的触发词",
        uninstall: "移除",
        uninstalling: "移除中…",
        confirmUninstall: "确认从本地 Skills 目录移除该 Skill？",
        skillsCount: "Skill",
        hooksCount: "钩子",
        unsupportedHooksCount: "不支持的钩子",
        managedSources: "Git 来源",
        noSources: "暂无 Git 来源。",
        allSkills: "全部 Skill",
        recentLabel: "最近记录",
        noActivity: "暂无操作记录。",
        search: "搜索名称或描述",
        noResults: "没有匹配的 Skill。请尝试其他关键词。",
        noSkills: "未发现 Skill。",
        loading: "正在加载…",
        errorTitle: "加载失败",
        rpcFailed: "请求失败",
        actionFailed: "操作失败",
        installDone: "安装完成",
        updateDone: "同步完成",
        uninstallDone: "移除完成",
        modeSaved: "模式已保存",
        triggersSaved: "触发词已保存",
        configSaved: "设置已保存",
        refreshDone: "列表已刷新",
        warnings: "警告",
        updated: "已更新",
        removed: "已移除",
        unchanged: "无变化",
        error: "错误",
        noChanges: "没有变化",
        user: "用户",
        project: "项目",
        sourceUserDsh: "用户 · .dsh",
        sourceUserAgents: "用户 · .agents",
        sourceProjectDsh: "项目 · .dsh",
        sourceProjectAgents: "项目 · .agents",
        sourceCustom: "自定义",
        sourceBundled: "内置",
        sourceRuntime: "运行时",
        eventInstall: "安装",
        eventUpdate: "更新",
        eventUpdateError: "更新错误",
        eventUninstall: "移除",
        eventSetMode: "设置模式",
        eventSetTriggers: "设置触发词",
        eventSetHooks: "设置钩子",
        eventSetConfig: "更改设置",
      },
      en: {
        nav: "Skill manager",
        skillsRoot: "Skills directory",
        workspaceLabel: "Project workspace",
        workspacePath: "Workspace path",
        workspaceEmpty: "User and bundled skills",
        workspaceHint: "Enter a project path to include .dsh/skills and .agents/skills. Clear the path to hide project skills.",
        enabled: "Enable proactive loading",
        enabledHint: "DSH loads or suggests skills based on the conversation.",
        disabledHint: "You can still use skills manually.",
        maxAuto: "Auto-load limit per turn",
        maxAutoHint: "Choose 0 to 8. DSH can suggest additional skills.",
        decrease: "Decrease limit",
        increase: "Increase limit",
        update: "Update all sources",
        updating: "Updating…",
        refresh: "Refresh",
        refreshing: "Refreshing…",
        dismiss: "Dismiss message",
        gitUnavailable: "Install Git to add or update sources.",
        installTitle: "Install from Git",
        repository: "Repository",
        urlPlaceholder: "owner/repo or Git URL",
        refLabel: "Branch or tag (optional)",
        installBtn: "Install",
        installing: "Installing…",
        installHint: "Install only trusted repositories. DSH can run Node.js hooks that Codex or Claude plugins declare in the repository.",
        modeLabel: "Activation mode",
        modeAuto: "Auto-load",
        modeSuggest: "Suggest",
        modeOff: "Off",
        triggerLabel: "Custom triggers",
        triggerPlaceholder: "Separate with commas. Use re: for regex.",
        declaredTriggers: "Triggers declared by the skill",
        uninstall: "Remove",
        uninstalling: "Removing…",
        confirmUninstall: "Remove this skill from the local skills directory?",
        skillsCount: "Skills",
        hooksCount: "Hooks",
        unsupportedHooksCount: "Unsupported hooks",
        managedSources: "Git sources",
        noSources: "No Git sources yet.",
        allSkills: "All skills",
        recentLabel: "Recent activity",
        noActivity: "No recent activity.",
        search: "Search by name or description",
        noResults: "No matching skills. Try another search.",
        noSkills: "No skills found.",
        loading: "Loading…",
        errorTitle: "Load failed",
        rpcFailed: "Request failed",
        actionFailed: "Action failed",
        installDone: "Installation complete",
        updateDone: "Sync complete",
        uninstallDone: "Removal complete",
        modeSaved: "Mode saved",
        triggersSaved: "Triggers saved",
        configSaved: "Settings saved",
        refreshDone: "List refreshed",
        warnings: "Warnings",
        updated: "Updated",
        removed: "Removed",
        unchanged: "Unchanged",
        error: "Error",
        noChanges: "No changes",
        user: "User",
        project: "Project",
        sourceUserDsh: "User · .dsh",
        sourceUserAgents: "User · .agents",
        sourceProjectDsh: "Project · .dsh",
        sourceProjectAgents: "Project · .agents",
        sourceCustom: "Custom",
        sourceBundled: "Bundled",
        sourceRuntime: "Runtime",
        eventInstall: "Install",
        eventUpdate: "Update",
        eventUpdateError: "Update error",
        eventUninstall: "Remove",
        eventSetMode: "Set mode",
        eventSetTriggers: "Set triggers",
        eventSetHooks: "Set hooks",
        eventSetConfig: "Set configuration",
      },
    };

    const styles = `
      .dsh-sm {
        --ink: var(--dsw-alias-label-primary, #13161c);
        --muted: var(--dsw-alias-label-secondary, #636874);
        --fill: var(--dsw-alias-interactive-bg-hover, #f1f3f6);
        --border: var(--dsw-alias-border-l3, #e1e4eb);
        --layer: var(--dsw-alias-bg-layer-2, #fff);
        --primary: #2364dc;
        --accent: color-mix(in srgb, var(--dsw-alias-link, #3871e2) 76%, var(--ink));
        --danger: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d52b33) 80%, var(--ink));
        width: 100%; min-width: 0; container-type: inline-size; color: var(--ink);
        font: 14px/1.45 -apple-system, system-ui, sans-serif; overflow-wrap: anywhere;
      }
      .dsh-sm * { box-sizing: border-box; min-width: 0 }
      .dsh-sm :is(h2, p) { margin: 0 }
      .dsh-sm h2 { margin-right: auto; font-size: 21px; font-weight: 650; letter-spacing: -.4px }
      .dsh-sm svg { display: block; flex: none }
      .dsh-sm :is(button, input, select) {
        margin: 0; padding: 0; background: transparent; color: inherit; border: 0; font: inherit; text-align: left;
      }
      .dsh-sm :is(button, select, [role=switch], label.setting) { cursor: pointer }
      .dsh-sm :disabled { opacity: .48; cursor: default }
      .dsh-sm [aria-disabled=true] { cursor: wait }
      .dsh-sm :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }
      .dsh-sm :is(.refresh, .segments button[aria-pressed=false], .step button):enabled:hover { background-color: var(--fill) }
      .dsh-sm :is(button.setting, .summary button):hover { color: var(--accent) }
      .dsh-sm :is(select, .action):enabled:hover { box-shadow: inset 0 0 0 1px var(--border) }
      .dsh-sm .row { display: flex; align-items: center; gap: 12px }
      .dsh-sm .wrap { flex-wrap: wrap }
      .dsh-sm .title { flex: 1; font-weight: 550 }
      .dsh-sm .hint { display: block; font-size: 12.5px; font-weight: 400; color: var(--muted); margin-top: 3px }
      .dsh-sm .clip { white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
      .dsh-sm .action {
        display: inline-flex; align-items: center; gap: 6px; border-radius: 20px; padding: 8px 15px;
        background: var(--fill); font-size: 13px; font-weight: 500;
      }
      .dsh-sm .primary { color: #fff; background: var(--primary) }
      .dsh-sm .primary:enabled:hover { background: #1854bf }
      .dsh-sm .action:has(svg) { padding-left: 12px }
      .dsh-sm .action[aria-expanded=true] svg { transform: rotate(45deg) }
      .dsh-sm .refresh { padding: 9px; color: var(--muted); border-radius: 50% }
      .dsh-sm .danger { color: var(--danger) }
      .dsh-sm .settings { margin: 18px 0 23px; border: 1px solid var(--border); border-radius: 16px; padding: 0 16px }
      .dsh-sm .setting { width: 100%; padding: 13px 0 }
      .dsh-sm .setting + .setting, .dsh-sm .item + .item { border-top: 1px solid color-mix(in srgb, var(--border) 65%, transparent) }
      .dsh-sm .icon {
        flex: none; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 9px;
        color: var(--accent); background: color-mix(in srgb, var(--dsw-alias-link, #4176e6) 11%, transparent);
      }
      .dsh-sm .max { background: #9252ff1a; color: var(--dsw-alias-state-done-primary, #7148cb) }
      .dsh-sm .folder { background: #ffaf1b29; color: var(--dsw-alias-state-warn-label, #b07108) }
      .dsh-sm .switch {
        appearance: none; flex: none; width: 42px; height: 24px; padding: 3px; border-radius: 18px;
        background: var(--dsw-alias-label-tertiary, #828994); corner-shape: round;
      }
      .dsh-sm .switch::after { content: ""; display: block; width: 18px; height: 18px; border-radius: 50%; background: white }
      .dsh-sm .switch:checked { background: var(--primary) }
      .dsh-sm .switch:checked::after { transform: translateX(18px) }
      @media (prefers-reduced-motion: no-preference) {
        .dsh-sm .switch { transition: background-color .16s }
        .dsh-sm .switch::after { transition: transform .16s }
        .dsh-sm .action svg { transition: transform .16s }
      }
      .dsh-sm .step { flex: none; gap: 0; border-radius: 9px; background: var(--fill) }
      .dsh-sm .step button { width: 31px; height: 30px; text-align: center; font-size: 16px; border-radius: 9px }
      .dsh-sm .step span { width: 16px; text-align: center; font-weight: 600 }
      .dsh-sm .segments { background: var(--fill); padding: 4px; gap: 0; border-radius: 12px; align-items: stretch }
      .dsh-sm .segments button {
        flex: 1; text-align: center; border-radius: 9px; padding: 7px 2px;
        font-size: 13px; font-weight: 500; color: var(--muted);
      }
      .dsh-sm .segments button[aria-pressed=true] { color: var(--ink); background: var(--layer); box-shadow: 0 1px 3px #0002 }
      .dsh-sm .count { margin-left: 12px }
      .dsh-sm .search { position: relative; margin: 16px 0 4px; color: var(--muted) }
      .dsh-sm .search svg { position: absolute; left: 13px; pointer-events: none }
      .dsh-sm .field { font-size: 13px; font-weight: 500 }
      .dsh-sm .input {
        display: block; width: 100%; padding: 9px 12px; margin-top: 6px; color: var(--ink);
        border: 1px solid var(--border); border-radius: 10px; font-size: 13px; font-weight: 400;
      }
      .dsh-sm .input::placeholder { color: var(--muted) }
      .dsh-sm .search input { margin-top: 0; padding-left: 37px }
      .dsh-sm .item { padding: 15px 5px }
      .dsh-sm .summary { position: relative; padding-right: 28px }
      .dsh-sm .summary button::after { content: ""; position: absolute; inset: -6px 0 }
      .dsh-sm .summary button > svg { position: absolute; right: 0; top: calc(50% - 8px) }
      .dsh-sm .badge {
        margin-left: 6px; border-radius: 5px; padding: 2px 6px; background: var(--fill);
        color: var(--muted); font-size: 11px; font-weight: 400; white-space: nowrap;
      }
      .dsh-sm .mode { flex: none; position: relative; font-size: 12px; font-weight: 500 }
      .dsh-sm .mode select { appearance: none; padding: 7px 31px 7px 9px; border-radius: 9px; background: var(--fill) }
      .dsh-sm .mode svg { position: absolute; top: calc(50% - 7px); right: 9px; pointer-events: none }
      .dsh-sm .mode option { color: var(--ink); background: var(--layer) }
      .dsh-sm .auto { color: var(--accent) }
      .dsh-sm .auto select { background: color-mix(in srgb, var(--dsw-alias-link, #4176e6) 10%, transparent) }
      .dsh-sm .off { color: var(--muted) }
      .dsh-sm .off select { background: transparent; box-shadow: inset 0 0 0 1px var(--border) }
      .dsh-sm .details { display: grid; gap: 9px; margin-top: 12px; font-size: 13px }
      .dsh-sm .install { grid-template-columns: 3fr 2fr }
      .dsh-sm .install .row { grid-column: 1 / -1 }
      .dsh-sm .feedback {
        position: sticky; bottom: 10px; z-index: 1; width: fit-content; max-width: 100%; margin: 12px auto;
        background: var(--dsw-alias-toast-bg, #34363c); color: var(--dsw-alias-toast-label, white);
        border-radius: 12px; box-shadow: 0 3px 14px #0002; padding: 9px 14px; font-size: 13px;
      }
      .dsh-sm .feedback p { white-space: pre-wrap; max-height: 25vh; overflow: auto }
      .dsh-sm .feedback button { padding: 4px; flex: none; border-radius: 50% }
      .dsh-sm .feedback[role=alert] { background: var(--layer); color: var(--danger); border: 1px solid var(--border) }
      .dsh-sm .feedback.temporary { pointer-events: none }
      .dsh-sm .empty { color: var(--muted); padding: 26px 8px; text-align: center; font-size: 13px }
      @container (max-width: 420px) {
        .dsh-sm .install { grid-template-columns: 1fr }
        .dsh-sm .settings { padding: 0 11px }
        .dsh-sm .row:not(.segments, .step) { gap: 8px }
        .dsh-sm .segments button { font-size: 12px }
        .dsh-sm .count { margin-left: 5px }
        .dsh-sm h2 { font-size: 18px }
        .dsh-sm .summary { padding-right: 22px }
      }
      @container (max-width: 312px) {
        .dsh-sm .action:has(svg) { padding-inline: 9px; font-size: 12px; gap: 3px }
        .dsh-sm .refresh { padding: 6px }
        .dsh-sm h2 { font-size: 17px }
      }
    `;

    const icons = {
      refresh: "M20 5v6h-6 M20 11a8 8 0 1 0-2 7",
      add: "M5 12h14M12 5v14",
      close: "M5 5l14 14M19 5 5 19",
      auto: "M10 3L12.5 10 20 12.5 12.5 15 10 22 7.5 15 1 12.5 7.5 10ZM19 2v5M16.5 4.5h5",
      max: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
      folder: "M2 5q0-1 1-1h6l2 3h10q1 0 1 1v11q0 1-1 1H3q-1 0-1-1Z",
      down: "M6 9l6 6 6-6",
      right: "M10 6l6 6-6 6",
      search: "M16 16l5 5M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 0 0 15 0",
    };

    function icon(name, size = 18) {
      return h("svg", {
        width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
        strokeWidth: 1.85, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
      }, h("path", { d: icons[name] }));
    }

    const scopeOf = (skill) =>
      skill.source === "project-dsh" || skill.source === "project-agents" ? "project" : "user";

    const targetOf = (skill) => ({ scope: scopeOf(skill), cwd: skill.cwd });

    function blurOnEnter(event) {
      if (event.key === "Enter" && !event.nativeEvent?.isComposing) event.currentTarget.blur();
    }

    function gitInfo(url, ref, commit) {
      return h("span", { className: "hint" }, url, ref && (url ? ` · ${ref}` : ref),
        commit && h("code", { title: commit }, ` @ ${commit.slice(0, 7)}`));
    }

    function SkillRow({ skill, t, busy, run }) {
      const [open, setOpen] = useState(false);
      const { name, git, source = "custom", activationMode, userTriggers = [] } = skill;
      const origin = SOURCE_KEYS[source] ? t(SOURCE_KEYS[source]) : source;
      const badge = git ? "Git" : source.startsWith("user-") || source.startsWith("project-") ? t(scopeOf(skill)) : origin;
      const declared = (skill.triggers || []).filter((trigger) => !userTriggers.includes(trigger));
      const commitTriggers = (event) => {
        const raw = event.currentTarget.value;
        if (raw === userTriggers.join(", ")) return;
        const triggers = raw.split(",").map((item) => item.trim()).filter(Boolean);
        if (triggers.length === userTriggers.length && triggers.every((item, i) => item === userTriggers[i])) return;
        run("set-triggers", { name, triggers, ...targetOf(skill) });
      };

      return h("div", { className: "item" },
        h("div", { className: "row summary" },
          h("button", {
            type: "button", className: "title", "aria-expanded": open, onClick: () => setOpen(!open),
            "aria-label": `${name} · ${badge}`,
          }, name, h("span", { className: "badge" }, badge),
          skill.description && h("span", { className: open ? "hint" : "hint clip" }, skill.description),
          icon(open ? "down" : "right", 16)),
          h("span", { className: `mode ${activationMode}` },
            h("select", {
              "aria-label": `${t("modeLabel")} · ${name}`,
              value: activationMode, "aria-disabled": !!busy,
              onChange: (event) => run("set-mode", { name, mode: event.target.value, ...targetOf(skill) }),
            }, MODES.map((mode) => h("option", { key: mode, value: mode }, t(MODE_KEYS[mode])))),
            icon("down", 14))),
        open && h("div", { className: "details" },
          h("label", { className: "field" }, t("triggerLabel"),
            h("input", {
              key: JSON.stringify(userTriggers), type: "text", className: "input",
              "aria-label": `${t("triggerLabel")} · ${name}`, placeholder: t("triggerPlaceholder"),
              defaultValue: userTriggers.join(", "), disabled: !!busy,
              onBlur: commitTriggers, onKeyDown: blurOnEnter,
            })),
          declared.length > 0 && h("span", { className: "hint" }, `${t("declaredTriggers")} · ${declared.join(", ")}`),
          h("div", { className: "row" },
            h("div", { className: "title" },
              h("span", { className: "hint" }, `${origin} · ${t("hooksCount")} ${skill.hooksCount || 0}`),
              git && gitInfo(git.sourceUrl, git.ref, git.commit)),
            git && h("button", {
              type: "button", className: "action danger", disabled: !!busy,
              onClick: () => {
                if (window.confirm(`${t("confirmUninstall")}\n${name}`)) run("uninstall", { name });
              },
            }, busy === "uninstall" ? t("uninstalling") : t("uninstall")))));
    }

    function sourceRow(source, skills, t) {
      const plugin = source.plugin || {};
      const members = source.skills?.length ? source.skills : skills.filter((skill) => skill.git?.sourceUrl === source.url);
      const unsupported = plugin.unsupportedHooks?.length || 0;
      return h("div", { key: source.id, className: "item" },
        h("span", { className: "title" }, plugin.name || source.url),
        plugin.version && h("span", { className: "badge" }, `v${plugin.version}`),
        plugin.description && h("p", { className: "hint" }, plugin.description),
        gitInfo(plugin.name ? source.url : "", source.ref, source.commit),
        h("p", { className: "hint" },
          `${t("skillsCount")} ${members.length} · ${t("hooksCount")} ${plugin.hooks?.length || 0}`,
          unsupported > 0 && ` · ${t("unsupportedHooksCount")} ${unsupported}`),
        members.length > 0 && h("p", { className: "hint" }, members.map((skill) => skill.name).join(", ")));
    }

    function ManagerSection({ connection, t }) {
      const [view, setView] = useState(null);
      const [notice, setNotice] = useState(null);
      const [busy, setBusy] = useState("list");
      const [pane, setPane] = useState("skills");
      const [query, setQuery] = useState("");
      const [installOpen, setInstallOpen] = useState(false);
      const [url, setUrl] = useState("");
      const [ref, setRef] = useState("");
      const [workspaceOpen, setWorkspaceOpen] = useState(false);
      const [cwd, setCwd] = useState("");
      const appliedCwd = useRef("");

      const translatedDetail = (value) => {
        if (typeof value !== "string") return "";
        return value
          .replace(/^installed:/gm, `${t("installDone")}:`)
          .replace(/^warnings:/gm, `${t("warnings")}:`)
          .replace(/^updated:/gm, `${t("updated")}:`)
          .replace(/^removed:/gm, `${t("removed")}:`)
          .replace(/^unchanged:/gm, `${t("unchanged")}:`)
          .replace(/^error:/gm, `${t("error")}:`)
          .replace(/^no changes$/gm, t("noChanges"));
      };

      const successNotice = (label, value, payload) => {
        if (label === "install") return translatedDetail(value) || t("installDone");
        if (label === "update") return translatedDetail(value) || t("updateDone");
        if (label === "uninstall") return `${t("uninstallDone")}: ${payload?.name ?? ""}`.trim();
        if (label === "set-mode") return `${t("modeSaved")}: ${t(MODE_KEYS[payload.mode])}`;
        if (label === "set-triggers") return t("triggersSaved");
        if (label === "set-config") return t("configSaved");
        if (label === "refresh") return t("refreshDone");
        return translatedDetail(value) || t("refreshDone");
      };

      const call = useCallback(async (endpoint, payload, signal) => {
        const response = await fetch(SETTINGS_ROUTE, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ endpoint, payload: payload ?? {} }),
          signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const result = await response.json();
        if (!result.ok) throw new Error((result.error && result.error.message) || t("rpcFailed"));
        return result.value;
      }, [t]);

      const reload = useCallback(async (endpoint, path, signal) => {
        const next = await call(endpoint, { cwd: path || undefined }, signal);
        appliedCwd.current = path;
        setCwd(path);
        setView(next);
      }, [call]);

      useEffect(() => {
        const controller = new AbortController();
        reload("list", appliedCwd.current, controller.signal).catch((reason) => {
          if (!controller.signal.aborted) setNotice({ error: true, text: `${t("errorTitle")}: ${reason.message}` });
        }).finally(() => {
          if (!controller.signal.aborted) setBusy(null);
        });
        return () => controller.abort();
      }, [reload, t]);

      useEffect(() => {
        if (!notice?.temporary) return;
        const timer = setTimeout(() => setNotice(null), 2500);
        return () => clearTimeout(timer);
      }, [notice]);

      const run = async (endpoint, payload) => {
        if (busy) return;
        setBusy(endpoint);
        setNotice(null);
        let loading = endpoint === "refresh";
        try {
          let result;
          if (endpoint === "refresh") {
            await reload("refresh", cwd.trim());
          } else {
            result = await call(endpoint, payload);
            if (endpoint === "install") {
              setUrl("");
              setRef("");
              setInstallOpen(false);
            }
            loading = true;
            await reload("list", appliedCwd.current);
          }
          setNotice({
            text: successNotice(endpoint, result, payload),
            temporary: endpoint !== "install" && endpoint !== "update",
          });
        } catch (reason) {
          setCwd(appliedCwd.current);
          const title = loading ? t("errorTitle") : t("actionFailed");
          setNotice({ error: true, text: `${title}: ${reason.message || String(reason)}` });
        } finally {
          setBusy(null);
        }
      };

      const disabled = !!busy;
      const hasGit = view?.meta.hasGit;
      const refresh = busy === "refresh" ? t("refreshing") : t("refresh");
      const header = h("div", { className: "row wrap" },
        h("h2", null, t("nav")),
        h("button", {
          type: "button", className: "refresh", title: refresh, "aria-label": refresh,
          "aria-disabled": disabled, onClick: () => run("refresh"),
        }, icon("refresh")),
        h("button", {
          type: "button", className: "action primary", "aria-expanded": installOpen,
          disabled: disabled || !hasGit, onClick: () => setInstallOpen(!installOpen),
        }, icon("add"), t("installTitle")));

      const feedback = notice && h("div", {
        className: notice.temporary ? "row feedback temporary" : "row feedback",
        role: notice.error ? "alert" : "status",
      }, h("p", null, notice.text),
      view && !notice.temporary && h("button", {
        type: "button", "aria-label": t("dismiss"), onClick: () => setNotice(null),
      }, icon("close", 16)));

      if (!view) return h("section", { className: "dsh-sm" },
        h("style", null, styles), header, busy ? h("p", { className: "empty", role: "status" }, t("loading")) : feedback);

      const { config = {}, skills = [], skillSources = [], events = [] } = view;
      const maxAuto = config.maxAuto ?? 2;
      const changeConfig = (field, value) => run("set-config", { config: { ...config, [field]: value } });

      const installForm = installOpen && hasGit && h("form", {
        className: "install details",
        onSubmit: (event) => {
          event.preventDefault();
          if (!disabled && url.trim()) run("install", { url: url.trim(), ref: ref.trim() || undefined });
        },
      },
      h("label", { className: "field" }, t("repository"),
        h("input", {
          type: "text", className: "input", disabled, value: url, placeholder: t("urlPlaceholder"),
          onChange: (event) => setUrl(event.target.value),
        })),
      h("label", { className: "field" }, t("refLabel"),
        h("input", {
          type: "text", className: "input", disabled, value: ref, onChange: (event) => setRef(event.target.value),
        })),
      h("div", { className: "row" },
        h("p", { className: "title hint" }, t("installHint")),
        h("button", {
          type: "submit", className: "action primary", disabled: disabled || !url.trim(),
        }, busy === "install" ? t("installing") : t("installBtn"))));

      const settings = h("div", { className: "settings" },
        h("label", { className: "row setting" },
          h("span", { className: "icon" }, icon("auto")),
          h("span", { className: "title" }, t("enabled"),
            h("span", { className: "hint" }, config.enabled === false ? t("disabledHint") : t("enabledHint"))),
          h("input", {
            type: "checkbox", role: "switch", className: "switch", "aria-label": t("enabled"),
            checked: config.enabled !== false, "aria-disabled": disabled,
            onChange: (event) => changeConfig("enabled", event.target.checked),
          })),
        h("div", { className: "row setting" },
          h("span", { className: "icon max" }, icon("max")),
          h("span", { className: "title" }, t("maxAuto"), h("span", { className: "hint" }, t("maxAutoHint"))),
          h("div", { className: "row step", role: "group", "aria-label": t("maxAuto") },
            h("button", {
              type: "button", "aria-label": t("decrease"), "aria-disabled": disabled || maxAuto <= 0,
              disabled: maxAuto <= 0,
              onClick: () => changeConfig("maxAuto", maxAuto - 1),
            }, "−"),
            h("span", { "aria-live": "polite" }, maxAuto),
            h("button", {
              type: "button", "aria-label": t("increase"), "aria-disabled": disabled || maxAuto >= 8,
              disabled: maxAuto >= 8,
              onClick: () => changeConfig("maxAuto", maxAuto + 1),
            }, "+"))),
        h("button", {
          type: "button", className: "row setting", "aria-expanded": workspaceOpen,
          onClick: () => setWorkspaceOpen(!workspaceOpen),
        },
        h("span", { className: "icon folder" }, icon("folder")),
        h("span", { className: "title" }, t("workspaceLabel"),
          h("span", { className: "hint clip", title: appliedCwd.current }, appliedCwd.current || t("workspaceEmpty"))),
        icon(workspaceOpen ? "down" : "right", 16)),
        workspaceOpen && h("div", { className: "setting" },
          h("label", { className: "field" }, t("workspacePath"),
            h("input", {
              type: "text", className: "input", disabled, value: cwd,
              onChange: (event) => setCwd(event.target.value), onKeyDown: blurOnEnter,
              onBlur: () => {
                if (cwd.trim() !== appliedCwd.current) run("refresh");
              },
            })),
          h("p", { className: "hint" }, t("workspaceHint")),
          h("p", { className: "hint" }, `${t("skillsRoot")} · ${view.meta.skillsRoot}`)));

      const segments = [
        ["skills", t("allSkills"), skills.length],
        ["sources", t("managedSources"), skillSources.length],
        ["activity", t("recentLabel")],
      ];

      const empty = (key) => h("p", { className: "empty" }, t(key));
      const skillsPane = () => {
        const term = query.trim().toLowerCase();
        const builtIn = (skill) => skill.source === "runtime" || skill.source === "bundled";
        const matches = skills.filter((skill) => skill.name.toLowerCase().includes(term)
          || skill.description?.toLowerCase().includes(term))
          .sort((a, b) => builtIn(a) - builtIn(b));
        return h("div", null,
          h("label", { className: "row search" }, icon("search", 17),
            h("input", {
              type: "search", className: "input", placeholder: t("search"), "aria-label": t("search"),
              value: query, onChange: (event) => setQuery(event.target.value),
            })),
          matches.length === 0 && empty(skills.length ? "noResults" : "noSkills"),
          matches.map((skill) => h(SkillRow, {
            key: `${skill.cwd || ""}:${skill.source}:${skill.name}`, skill, t, busy, run,
          })));
      };

      return h("section", { className: "dsh-sm" },
        h("style", null, styles), header,
        !hasGit && h("p", { className: "hint" }, t("gitUnavailable")),
        installForm, settings,
        h("div", { className: "row segments" },
          segments.map(([id, label, count]) => h("button", {
            key: id, type: "button", "aria-pressed": pane === id, onClick: () => setPane(id),
            "aria-label": count === undefined ? label : `${label} (${count})`,
          }, label, count !== undefined && h("span", { className: "count" }, count)))),
        pane === "skills" && skillsPane(),
        pane === "sources" && (skillSources.length ?
          h("div", null,
            h("div", { className: "row item" },
              h("span", { className: "title" }, t("managedSources")),
              h("button", {
                type: "button", className: "action", disabled: !hasGit, "aria-disabled": disabled || !hasGit,
                onClick: () => run("update"),
              }, busy === "update" ? t("updating") : t("update"))),
            skillSources.map((source) => sourceRow(source, skills, t))) : empty("noSources")),
        pane === "activity" && (events.length ? events.map((event, index) =>
          h("div", { key: `${event.at}-${index}`, className: "item" },
            h("div", { className: "row wrap" },
              h("span", { className: "title" }, EVENT_KEYS[event.kind] ? t(EVENT_KEYS[event.kind]) : event.kind),
              h("time", { className: "hint" }, new Date(event.at).toLocaleString())),
            h("p", { className: "hint" }, translatedDetail(event.detail)))) : empty("noActivity")),
        feedback);
    }

    const name = "dsh-skills-manager";
    const inject = ["slots", "connection", "locale"];

    function apply(ctx) {
      const t = ctx.locale ? ctx.locale.bind("skillManager") : (key) => DICT.en[key] ?? key;
      ctx.effect(() => {
        const dispose = ctx.locale.register("skillManager", DICT);
        return () => void dispose();
      }, "skill-manager: dictionaries");
      const slots = ctx.get("slots");
      if (slots === undefined) return;
      const connection = ctx.get("connection");
      if (connection === undefined) return;
      slots.inject("settings.section", () => slots.register({
        name: "settings.section",
        id: "skill-manager",
        order: 45,
        label: () => t("nav"),
        locale: "skillManager",
        inject: () => ({ connection }),
      }, ManagerSection));
    }

    exports.apply = apply;
    exports.inject = inject;
    exports.name = name;
    return module.exports;
  },
});
