module.exports = [
"[project]/components/ventiguard/CommandStrip.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CommandStrip",
    ()=>CommandStrip
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$usb$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Usb$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/usb.mjs [app-ssr] (ecmascript) <export default as Usb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ventiguard.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function CommandStrip() {
    const { state } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTelemetry"])();
    const workerCount = state.workers.length;
    const { gridOnline, gridKw, batteryPct, batteryRuntimeH } = state.power;
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activePort, setActivePort] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const activePortRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [portLabel, setPortLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [connectionError, setConnectionError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [connecting, setConnecting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        return ()=>{
            if (activePortRef.current) {
                void activePortRef.current.close().catch((error)=>{
                    console.error('Unable to close the USB serial port.', error);
                });
            }
        };
    }, []);
    const connectUsb = async ()=>{
        setConnectionError('');
        const serial = navigator.serial;
        if (!window.isSecureContext || !serial) {
            setConnectionError('USB serial requires a supported browser and a secure connection.');
            return;
        }
        setConnecting(true);
        try {
            const port = await serial.requestPort();
            const { usbVendorId, usbProductId } = port.getInfo();
            if (port !== activePort) {
                await port.open({
                    baudRate: 115200
                });
                if (activePort) {
                    try {
                        await activePort.close();
                    } catch (error) {
                        await port.close().catch((closeError)=>{
                            console.error('Unable to close the newly selected USB serial port.', closeError);
                        });
                        throw error;
                    }
                }
            }
            activePortRef.current = port;
            const usbId = usbVendorId !== undefined && usbProductId !== undefined ? `USB ${usbVendorId.toString(16).padStart(4, '0')}:${usbProductId.toString(16).padStart(4, '0')}` : 'USB serial';
            setActivePort(port);
            setPortLabel(usbId);
            setMenuOpen(false);
        } catch (error) {
            if (error instanceof DOMException && error.name === 'NotFoundError') {
                return;
            }
            setConnectionError(error instanceof Error ? error.message : 'Unable to connect to the selected USB port.');
        } finally{
            setConnecting(false);
        }
    };
    const useSimulator = async ()=>{
        setConnectionError('');
        if (activePort) {
            try {
                await activePort.close();
            } catch (error) {
                setConnectionError(error instanceof Error ? error.message : 'Unable to close the USB serial port.');
                return;
            }
        }
        activePortRef.current = null;
        setActivePort(null);
        setPortLabel('');
        setMenuOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "flex shrink-0 flex-wrap items-center gap-3 border-b border-white/[0.08] bg-[#0D1424] px-4 py-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex shrink-0 items-center gap-2 pr-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                        className: "size-5 text-[#06B6D4]",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm font-semibold tracking-wide",
                        children: "VentiGuardAI"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-w-0 flex-1 flex-wrap items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TelemetryPill, {
                        label: "Workers mapped",
                        value: `${workerCount} TRACKED`
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TelemetryPill, {
                        label: "Max depth",
                        value: "-520m (3 LEVELS)"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 111,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TelemetryPill, {
                        label: "Grid power",
                        value: gridOnline ? `11.4 kV NOMINAL • ${gridKw.toLocaleString('en-US')} kW` : 'BATTERY BACKUP ONLY',
                        tone: gridOnline ? 'nominal' : 'critical'
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TelemetryPill, {
                        label: "Battery bank",
                        value: `${batteryPct.toFixed(1)}% (${batteryRuntimeH}h)`,
                        tone: batteryPct < 40 ? 'critical' : 'nominal'
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TelemetryPill, {
                        label: "Refuge",
                        value: `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["REFUGE_CAPACITY"]} cap.`
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                        className: "px-1 font-mono text-xs tabular-nums text-slate-400",
                        dateTime: state.nowMs ? new Date(state.nowMs).toISOString() : undefined,
                        children: state.nowMs ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatClock"])(state.nowMs, 'UTC')} UTC` : '--:--:-- UTC'
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative ml-auto shrink-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-haspopup": "menu",
                        "aria-expanded": menuOpen,
                        onClick: ()=>setMenuOpen((open)=>!open),
                        className: "flex h-8 items-center gap-1.5 rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 text-xs text-slate-300 transition hover:border-white/20 hover:text-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `size-1.5 rounded-full ${activePort ? 'bg-emerald-400' : 'bg-cyan-400'}`,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$usb$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Usb$3e$__["Usb"], {
                                className: "size-3.5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                                lineNumber: 139,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "max-w-28 truncate",
                                children: activePort ? portLabel : 'Simulator'
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                className: "size-3.5 text-slate-500",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    menuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "menu",
                        className: "absolute right-0 top-full z-50 mt-2 w-56 rounded-md border border-white/[0.12] bg-[#111A2B] p-1.5 shadow-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "menuitem",
                                onClick: ()=>void useSimulator(),
                                className: "w-full rounded px-2.5 py-2 text-left text-xs text-slate-200 transition hover:bg-white/[0.06]",
                                children: "Use simulator"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                                lineNumber: 148,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "menuitem",
                                disabled: connecting,
                                onClick: ()=>void connectUsb(),
                                className: "w-full rounded px-2.5 py-2 text-left text-xs text-slate-200 transition hover:bg-white/[0.06] disabled:cursor-wait disabled:opacity-60",
                                children: connecting ? 'Connecting…' : activePort ? 'Change USB / COM port…' : 'Connect USB / COM port…'
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                                lineNumber: 156,
                                columnNumber: 13
                            }, this),
                            connectionError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                role: "status",
                                className: "px-2.5 py-2 text-[11px] leading-relaxed text-rose-300",
                                children: connectionError
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                                lineNumber: 166,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                        lineNumber: 144,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
function TelemetryPill({ label, value, tone = 'nominal' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2 whitespace-nowrap rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[10px] uppercase tracking-wider text-slate-500",
                children: label
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `font-mono text-xs tabular-nums ${tone === 'critical' ? 'text-[#EF4444]' : 'text-slate-100'}`,
                children: value
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/CommandStrip.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/CommandStrip.tsx",
        lineNumber: 187,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ventiguard/MapConsole.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MapConsole",
    ()=>MapConsole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/terminal.mjs [app-ssr] (ecmascript) <export default as Terminal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ventiguard.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const LOG_TONE_CLASS = {
    info: 'text-slate-400',
    nominal: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"].nominal.text,
    warning: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"].warning.text,
    critical: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"].critical.text
};
function MapConsole() {
    const { state } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTelemetry"])();
    const entries = [
        ...state.log
    ].slice(0, 8).reverse();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-label": "Live event console",
        className: "flex h-36 shrink-0 flex-col border-t border-white/[0.1] bg-[#080D17]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "flex h-9 shrink-0 items-center justify-between border-b border-white/[0.08] px-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__["Terminal"], {
                                className: "size-3.5 text-[#06B6D4]",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MapConsole.tsx",
                                lineNumber: 22,
                                columnNumber: 11
                            }, this),
                            "Event console"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/MapConsole.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[10px] text-slate-500",
                        children: [
                            "SIMULATION OUTPUT · ",
                            state.log.length,
                            " EVENTS"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/MapConsole.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/MapConsole.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                role: "log",
                "aria-live": "polite",
                className: "min-h-0 flex-1 space-y-1 overflow-y-auto px-4 py-2 font-mono text-[11px] leading-4",
                children: [
                    entries.map((entry)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "flex min-w-0 gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                    className: "shrink-0 text-slate-500",
                                    children: entry.time
                                }, void 0, false, {
                                    fileName: "[project]/components/ventiguard/MapConsole.tsx",
                                    lineNumber: 30,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `min-w-0 break-words ${LOG_TONE_CLASS[entry.tone]}`,
                                    children: entry.text
                                }, void 0, false, {
                                    fileName: "[project]/components/ventiguard/MapConsole.tsx",
                                    lineNumber: 31,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, entry.id, true, {
                            fileName: "[project]/components/ventiguard/MapConsole.tsx",
                            lineNumber: 29,
                            columnNumber: 11
                        }, this)),
                    entries.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "text-slate-500",
                        children: "Waiting for system events…"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/MapConsole.tsx",
                        lineNumber: 34,
                        columnNumber: 34
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/MapConsole.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/MapConsole.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ventiguard/MineMap.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MineMap",
    ()=>MineMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ventiguard.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$MapConsole$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ventiguard/MapConsole.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$ScenarioPill$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ventiguard/ScenarioPill.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const VIEW_WIDTH = 1000;
const VIEW_HEIGHT = 560;
const SHAFT_INTAKE_X = 180;
const SHAFT_EXHAUST_X = 860;
const LEVEL_Y = {
    'L1-INTAKE': 150,
    'L2-NORTH': 270,
    'L3-4B': 390
};
const MOTION_COLOR = {
    Moving: '#10B981',
    Stationary: '#94A3B8',
    Evacuating: '#F59E0B'
};
const LEGEND = [
    {
        label: 'Moving',
        color: MOTION_COLOR.Moving
    },
    {
        label: 'Stationary',
        color: MOTION_COLOR.Stationary
    },
    {
        label: 'Evacuating',
        color: MOTION_COLOR.Evacuating
    }
];
const activateOnKey = (action)=>(event)=>{
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            action();
        }
    };
function MineMap() {
    const { state, actions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTelemetry"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-label": "Underground mine topology",
        className: "relative flex min-w-0 flex-1 flex-col overflow-hidden bg-[#070B14]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-sm font-semibold text-slate-100",
                            children: "Mine topology"
                        }, void 0, false, {
                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[11px] text-slate-500",
                            children: "Plan view · 3 levels · select a sector or worker for details"
                        }, void 0, false, {
                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative min-h-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`,
                        preserveAspectRatio: "xMidYMid meet",
                        className: "size-full transition-[view-box] duration-500",
                        role: "img",
                        "aria-label": `Schematic of mine levels, fans and workers. Focused on ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"][state.selectedSectorId].name}.`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                                        id: "airflow-arrow",
                                        viewBox: "0 0 10 10",
                                        refX: "6",
                                        refY: "5",
                                        markerWidth: "5",
                                        markerHeight: "5",
                                        orient: "auto",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M0 0 L10 5 L0 10 z",
                                            fill: "#06B6D4"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 69,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                        id: "breach-glow",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0%",
                                                stopColor: "#EF4444",
                                                stopOpacity: "0.35"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                                lineNumber: 72,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "100%",
                                                stopColor: "#EF4444",
                                                stopOpacity: "0"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                                lineNumber: 73,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 71,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "0",
                                y: "0",
                                width: VIEW_WIDTH,
                                height: "30",
                                fill: "#0D1424"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: "20",
                                y: "20",
                                className: "fill-slate-500 font-mono text-[11px]",
                                children: "SURFACE • 0m"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: SHAFT_INTAKE_X,
                                y1: "30",
                                x2: SHAFT_INTAKE_X,
                                y2: "480",
                                stroke: "#06B6D4",
                                strokeOpacity: "0.5",
                                strokeWidth: "3",
                                strokeDasharray: "6 10",
                                markerEnd: "url(#airflow-arrow)",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                                    attributeName: "stroke-dashoffset",
                                    from: "32",
                                    to: "0",
                                    dur: "1.2s",
                                    repeatCount: "indefinite"
                                }, void 0, false, {
                                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: SHAFT_EXHAUST_X,
                                y1: "480",
                                x2: SHAFT_EXHAUST_X,
                                y2: "30",
                                stroke: "#06B6D4",
                                strokeOpacity: "0.5",
                                strokeWidth: "3",
                                strokeDasharray: "6 10",
                                markerEnd: "url(#airflow-arrow)",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                                    attributeName: "stroke-dashoffset",
                                    from: "32",
                                    to: "0",
                                    dur: "1.2s",
                                    repeatCount: "indefinite"
                                }, void 0, false, {
                                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                                    lineNumber: 84,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: SHAFT_INTAKE_X + 12,
                                y: "58",
                                className: "fill-slate-400 text-[12px]",
                                children: "Shaft 1 Intake"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 86,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: SHAFT_EXHAUST_X + 12,
                                y: "58",
                                className: "fill-slate-400 text-[12px]",
                                children: "Shaft 3 Exhaust"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this),
                            Object.keys(LEVEL_Y).map((levelId)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: SHAFT_INTAKE_X,
                                            y1: LEVEL_Y[levelId],
                                            x2: SHAFT_EXHAUST_X,
                                            y2: LEVEL_Y[levelId],
                                            stroke: "#1E293B",
                                            strokeWidth: "10",
                                            strokeLinecap: "round"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 91,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: SHAFT_INTAKE_X,
                                            y1: LEVEL_Y[levelId],
                                            x2: SHAFT_EXHAUST_X,
                                            y2: LEVEL_Y[levelId],
                                            stroke: "#06B6D4",
                                            strokeOpacity: "0.18",
                                            strokeWidth: "2",
                                            strokeDasharray: "4 14",
                                            markerEnd: "url(#airflow-arrow)",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                                                attributeName: "stroke-dashoffset",
                                                from: "18",
                                                to: "0",
                                                dur: "1.6s",
                                                repeatCount: "indefinite"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                                lineNumber: 93,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: SHAFT_INTAKE_X - 150,
                                            y: LEVEL_Y[levelId] + 4,
                                            className: "fill-slate-400 font-mono text-[10px]",
                                            children: `LEVEL ${levelId === 'L1-INTAKE' ? '1' : levelId === 'L2-NORTH' ? '2' : '3'} · ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"][levelId].depthM}m`
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, levelId, true, {
                                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this)),
                            state.sectors['L3-4B'].severity !== 'nominal' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                "aria-label": `Sector 4B ${state.sectors['L3-4B'].severity} gas alert`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"]['L3-4B'].position.x,
                                        cy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"]['L3-4B'].position.y,
                                        r: "110",
                                        fill: "url(#breach-glow)"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 103,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"]['L3-4B'].position.x,
                                        cy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"]['L3-4B'].position.y,
                                        r: "70",
                                        fill: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"][state.sectors['L3-4B'].severity].hex,
                                        fillOpacity: "0.1",
                                        stroke: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"][state.sectors['L3-4B'].severity].hex,
                                        strokeDasharray: "4 6",
                                        strokeOpacity: "0.6"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 104,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FAN_LAYOUT"].map((layout)=>{
                                const fan = state.fans.find((f)=>f.id === layout.id);
                                const running = (fan?.rpm ?? 0) > 1000;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    "aria-label": `${layout.id} ${fan?.rpm ?? 0} RPM`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: layout.position.x,
                                            cy: layout.position.y,
                                            r: "14",
                                            fill: "#0D1424",
                                            stroke: fan?.locked ? '#F59E0B' : '#06B6D4',
                                            strokeOpacity: running ? 0.9 : 0.3,
                                            strokeWidth: "2"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 122,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: layout.position.x,
                                            y: layout.position.y + 4,
                                            textAnchor: "middle",
                                            className: "fill-slate-100 font-mono text-[8px]",
                                            children: "FAN"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 123,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: layout.position.x,
                                            y: layout.position.y - 23,
                                            textAnchor: "middle",
                                            className: "fill-cyan-300 font-mono text-[9px] tabular-nums",
                                            children: fan ? `${layout.id} · ${fan.rpm.toLocaleString('en-US')}` : layout.id
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 124,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: layout.position.x,
                                            y: layout.position.y + 25,
                                            textAnchor: "middle",
                                            className: "fill-slate-500 font-mono text-[8px]",
                                            children: [
                                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"][layout.sectorId].depthM,
                                                "m"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 127,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, layout.id, true, {
                                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                                    lineNumber: 121,
                                    columnNumber: 15
                                }, this);
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["REFUGE_POSITION"].x - 22,
                                        y: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["REFUGE_POSITION"].y - 62,
                                        width: "44",
                                        height: "20",
                                        rx: "4",
                                        fill: "#0D1424",
                                        stroke: "#10B981",
                                        strokeWidth: "1.5"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 135,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        x: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["REFUGE_POSITION"].x,
                                        y: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["REFUGE_POSITION"].y - 48,
                                        textAnchor: "middle",
                                        className: "fill-emerald-400 font-mono text-[10px]",
                                        children: "RC-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 136,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_IDS"].map((sectorId)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectorNode, {
                                    sectorId: sectorId,
                                    selected: state.selectedSectorId === sectorId,
                                    severityHex: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"][state.sectors[sectorId].severity].hex,
                                    onSelect: ()=>actions.selectSector(sectorId)
                                }, sectorId, false, {
                                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, this)),
                            state.workers.map((worker)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkerDot, {
                                    worker: worker,
                                    showPath: worker.motion === 'Evacuating',
                                    onSelect: ()=>actions.selectSector(worker.sectorId)
                                }, worker.id, false, {
                                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                                    lineNumber: 150,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-16 right-4 rounded-lg border border-white/[0.08] bg-[#0D1424]/95 p-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-500",
                                children: "Map key"
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                "aria-label": "Map symbols",
                                className: "flex flex-col gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-2 text-[10px] text-slate-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "size-2.5 rounded-full border-2 border-cyan-400",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                                lineNumber: 162,
                                                columnNumber: 80
                                            }, this),
                                            "Ventilation fan"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 162,
                                        columnNumber: 13
                                    }, this),
                                    LEGEND.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "flex items-center gap-2 text-[10px] text-slate-400",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "size-2 rounded-full",
                                                    style: {
                                                        backgroundColor: item.color
                                                    },
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ventiguard/MineMap.tsx",
                                                    lineNumber: 165,
                                                    columnNumber: 17
                                                }, this),
                                                "Worker · ",
                                                item.label
                                            ]
                                        }, item.label, true, {
                                            fileName: "[project]/components/ventiguard/MineMap.tsx",
                                            lineNumber: 164,
                                            columnNumber: 15
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-2 text-[10px] text-slate-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "size-2 rounded-full bg-emerald-500",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                                lineNumber: 169,
                                                columnNumber: 80
                                            }, this),
                                            "Sector / refuge"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                                        lineNumber: 169,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ventiguard/MineMap.tsx",
                                lineNumber: 161,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$ScenarioPill$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScenarioPill"], {}, void 0, false, {
                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$MapConsole$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MapConsole"], {}, void 0, false, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/MineMap.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
function SectorNode({ sectorId, selected, severityHex, onSelect }) {
    const { x, y } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"][sectorId].position;
    const label = sectorId === 'L3-4C' ? 'Refuge / 4C' : sectorId.replace('L3-', 'Sector ').replace('L2-', 'L2 ').replace('L1-', 'L1 ');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        role: "button",
        tabIndex: 0,
        "aria-label": `Select ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"][sectorId].name}`,
        "aria-pressed": selected,
        onClick: onSelect,
        onKeyDown: activateOnKey(onSelect),
        className: "cursor-pointer focus-visible:outline-none",
        children: [
            selected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: x,
                cy: y,
                r: "18",
                fill: "none",
                stroke: "#06B6D4",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 203,
                columnNumber: 20
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: x,
                cy: y,
                r: "9",
                fill: severityHex
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: x,
                y: y - 16,
                textAnchor: "middle",
                className: "fill-slate-300 font-mono text-[11px]",
                children: label
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/MineMap.tsx",
        lineNumber: 194,
        columnNumber: 5
    }, this);
}
function WorkerDot({ worker, showPath, onSelect }) {
    const color = MOTION_COLOR[worker.motion];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        role: "button",
        tabIndex: 0,
        "aria-label": `${worker.id} ${worker.name}, ${worker.motion}, ${worker.heartRate} bpm, ${worker.distanceToRefugeM} metres to refuge`,
        onClick: onSelect,
        onKeyDown: activateOnKey(onSelect),
        className: "cursor-pointer focus-visible:outline-none",
        children: [
            showPath && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: worker.position.x,
                y1: worker.position.y,
                x2: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["REFUGE_POSITION"].x,
                y2: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["REFUGE_POSITION"].y,
                stroke: "#10B981",
                strokeWidth: "2",
                strokeDasharray: "4 6"
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 230,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: worker.position.x,
                cy: worker.position.y,
                r: "6",
                fill: color
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: worker.position.x,
                cy: worker.position.y,
                r: "6",
                fill: "none",
                stroke: color,
                strokeWidth: "1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                        attributeName: "r",
                        values: "6;14;6",
                        dur: worker.motion === 'Evacuating' ? '1s' : '2.4s',
                        repeatCount: "indefinite"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                        attributeName: "opacity",
                        values: "0.8;0;0.8",
                        dur: worker.motion === 'Evacuating' ? '1s' : '2.4s',
                        repeatCount: "indefinite"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/MineMap.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/MineMap.tsx",
                lineNumber: 233,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/MineMap.tsx",
        lineNumber: 221,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ventiguard/RightDrawer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RightDrawer",
    ()=>RightDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ventiguard.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$TrendChart$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ventiguard/TrendChart.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$WorkerRoster$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ventiguard/WorkerRoster.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const SECTION_ORDER = {
    safety: [
        'gas',
        'trend',
        'roster',
        'fans'
    ],
    ventilation: [
        'fans',
        'gas',
        'trend',
        'roster'
    ],
    rescue: [
        'roster',
        'gas',
        'trend',
        'fans'
    ]
};
const SECTION_TITLES = {
    gas: 'Multi-Gas Readings',
    trend: 'CH₄ vs O₂ Trend (30 ticks)',
    fans: 'Ventilation Fans',
    roster: 'Worker Roster'
};
function RightDrawer() {
    const { state, rosterWorkers } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTelemetry"])();
    const sector = state.sectors[state.selectedSectorId];
    const sections = {
        gas: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(GasGrid, {
            sector: sector
        }, void 0, false, {
            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
            lineNumber: 35,
            columnNumber: 10
        }, this),
        trend: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$TrendChart$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TrendChart"], {
            ch4History: sector.ch4History,
            o2History: sector.o2History
        }, void 0, false, {
            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
            lineNumber: 36,
            columnNumber: 12
        }, this),
        fans: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FanList, {}, void 0, false, {
            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
            lineNumber: 37,
            columnNumber: 11
        }, this),
        roster: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$WorkerRoster$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WorkerRoster"], {
            workers: rosterWorkers,
            sortByDistance: state.role === 'rescue'
        }, void 0, false, {
            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
            lineNumber: 38,
            columnNumber: 13
        }, this)
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        "aria-label": `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ROLE_LABELS"][state.role]} action drawer`,
        className: "flex w-[360px] shrink-0 flex-col overflow-hidden border-l border-white/[0.08] bg-[#0D1424] xl:w-[420px]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectorHeader, {
                sector: sector
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3",
                children: SECTION_ORDER[state.role].map((key, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        open: key === 'fans' || key === 'roster',
                        className: `group rounded-xl border bg-[#070B14]/60 ${index === 0 ? 'border-[#06B6D4]/40' : 'border-white/[0.08]'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                className: "flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-[#06B6D4]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xs font-semibold text-slate-200",
                                        children: SECTION_TITLES[key]
                                    }, void 0, false, {
                                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                                        lineNumber: 57,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            index === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px] uppercase tracking-wider text-[#06B6D4]",
                                                children: "Priority"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                                                lineNumber: 60,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                className: "text-[10px] text-slate-500 transition-transform group-open:rotate-180",
                                                children: "▾"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                                                lineNumber: 62,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                                        lineNumber: 58,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                                lineNumber: 56,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-3 pb-3",
                                children: sections[key]
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this)
                        ]
                    }, `${state.role}-${key}`, true, {
                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
function SectorHeader({ sector }) {
    const tone = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"][sector.severity];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-b border-white/[0.08] p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start justify-between gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-mono text-[11px] tabular-nums text-slate-500",
                            children: [
                                sector.depthM,
                                "m • ",
                                sector.id
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-sm font-semibold text-slate-100",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"][sector.id].name
                        }, void 0, false, {
                            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                    lineNumber: 80,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: `shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wider ${tone.border} ${tone.bg} ${tone.text}`,
                    children: tone.label
                }, void 0, false, {
                    fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                    lineNumber: 86,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
            lineNumber: 79,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
function GasGrid({ sector }) {
    const { reading } = sector;
    const metrics = [
        {
            label: 'CH₄',
            value: reading.ch4.toFixed(2),
            unit: '%',
            alert: reading.ch4 >= 1.25 ? 'critical' : reading.ch4 >= 0.5 ? 'warning' : 'nominal'
        },
        {
            label: 'O₂',
            value: reading.o2.toFixed(1),
            unit: '%',
            alert: reading.o2 < 19.5 ? 'critical' : reading.o2 < 20 ? 'warning' : 'nominal'
        },
        {
            label: 'CO₂',
            value: Math.round(reading.co2).toLocaleString('en-US'),
            unit: 'ppm',
            alert: reading.co2 >= 2500 ? 'warning' : 'nominal'
        },
        {
            label: 'CO',
            value: reading.co.toFixed(1),
            unit: 'ppm',
            alert: 'nominal'
        },
        {
            label: 'Airway',
            value: reading.velocity.toFixed(2),
            unit: 'm/s',
            alert: 'nominal'
        },
        {
            label: 'Temp',
            value: reading.tempC.toFixed(1),
            unit: '°C',
            alert: 'nominal'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
        className: "grid grid-cols-3 gap-2",
        children: metrics.map((metric)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-lg border border-white/[0.08] bg-[#0D1424] p-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        className: "text-[10px] uppercase tracking-wider text-slate-500",
                        children: metric.label
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        className: `font-mono text-sm tabular-nums ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEVERITY_TONE"][metric.alert].text}`,
                        children: [
                            metric.value,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ml-0.5 text-[10px] text-slate-500",
                                children: metric.unit
                            }, void 0, false, {
                                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                                lineNumber: 112,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this)
                ]
            }, metric.label, true, {
                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                lineNumber: 108,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
}
function FanList() {
    const { state } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTelemetry"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "flex flex-col gap-2",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FAN_LAYOUT"].map((layout)=>{
            const fan = state.fans.find((f)=>f.id === layout.id);
            const rpm = fan?.rpm ?? 0;
            const percent = Math.min(100, Math.round(rpm / 2850 * 100));
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                className: "flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-12 font-mono text-xs text-slate-200",
                        children: layout.id
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                        lineNumber: 130,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]",
                        role: "meter",
                        "aria-label": `${layout.id} speed`,
                        "aria-valuemin": 0,
                        "aria-valuemax": 100,
                        "aria-valuenow": percent,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-full rounded-full bg-[#06B6D4] transition-[width] duration-700",
                            style: {
                                width: `${percent}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                            lineNumber: 132,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                        lineNumber: 131,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-24 text-right font-mono text-xs tabular-nums text-cyan-300",
                        children: [
                            rpm.toLocaleString('en-US'),
                            " RPM"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                        lineNumber: 134,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-16 text-right text-[10px] text-slate-500",
                        children: fan?.locked ? 'LOCKED' : `${percent}%`
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                        lineNumber: 137,
                        columnNumber: 13
                    }, this)
                ]
            }, layout.id, true, {
                fileName: "[project]/components/ventiguard/RightDrawer.tsx",
                lineNumber: 129,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/ventiguard/RightDrawer.tsx",
        lineNumber: 123,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ventiguard/ScenarioPill.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScenarioPill",
    ()=>ScenarioPill
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.mjs [app-ssr] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$battery$2d$charging$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BatteryCharging$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/battery-charging.mjs [app-ssr] (ecmascript) <export default as BatteryCharging>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ventiguard.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const SCENARIO_ICONS = {
    normal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
    methane: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"],
    outage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$battery$2d$charging$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BatteryCharging$3e$__["BatteryCharging"]
};
const SCENARIOS = [
    'normal',
    'methane',
    'outage'
];
function ScenarioPill() {
    const { state, actions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTelemetry"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": "Simulation controls",
        className: "absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.08] bg-[#0D1424]/95 p-1.5 shadow-lg shadow-black/40 backdrop-blur",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "px-2 text-[10px] uppercase tracking-wider text-slate-500",
                children: "Simulate"
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/ScenarioPill.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            SCENARIOS.map((scenario)=>{
                const Icon = SCENARIO_ICONS[scenario];
                const active = state.scenario === scenario;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    "aria-pressed": active,
                    onClick: ()=>actions.setScenario(scenario),
                    className: `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${active ? scenario === 'methane' ? 'bg-[#EF4444]/20 text-[#EF4444]' : scenario === 'outage' ? 'bg-[#F59E0B]/20 text-[#F59E0B]' : 'bg-[#10B981]/20 text-[#10B981]' : 'text-slate-400 hover:text-slate-200'}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                            className: "size-3.5",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/components/ventiguard/ScenarioPill.tsx",
                            lineNumber: 44,
                            columnNumber: 13
                        }, this),
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCENARIO_LABELS"][scenario]
                    ]
                }, scenario, true, {
                    fileName: "[project]/components/ventiguard/ScenarioPill.tsx",
                    lineNumber: 29,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/ScenarioPill.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ventiguard/TrendChart.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TrendChart",
    ()=>TrendChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
const WIDTH = 340;
const HEIGHT = 140;
const PAD_X = 28;
const PAD_Y = 10;
const CH4_RANGE = {
    min: 0,
    max: 2
};
const O2_RANGE = {
    min: 17,
    max: 21
};
const CH4_ALERT = 1.25;
const O2_ALERT = 19.5;
function toPoints(values, range) {
    const innerWidth = WIDTH - PAD_X * 2;
    const innerHeight = HEIGHT - PAD_Y * 2;
    const step = values.length > 1 ? innerWidth / (values.length - 1) : innerWidth;
    return values.map((value, index)=>{
        const ratio = (value - range.min) / (range.max - range.min);
        const x = PAD_X + index * step;
        const y = PAD_Y + innerHeight * (1 - Math.min(1, Math.max(0, ratio)));
        return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
}
function yFor(value, range) {
    const ratio = (value - range.min) / (range.max - range.min);
    return PAD_Y + (HEIGHT - PAD_Y * 2) * (1 - ratio);
}
function TrendChart({ ch4History, o2History }) {
    const latestCh4 = ch4History.at(-1) ?? 0;
    const latestO2 = o2History.at(-1) ?? 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
                className: "h-36 w-full",
                role: "img",
                "aria-label": `CH4 ${latestCh4.toFixed(2)} percent and O2 ${latestO2.toFixed(1)} percent over the last ${ch4History.length} seconds`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: PAD_X,
                        x2: WIDTH - PAD_X,
                        y1: yFor(CH4_ALERT, CH4_RANGE),
                        y2: yFor(CH4_ALERT, CH4_RANGE),
                        stroke: "#EF4444",
                        strokeDasharray: "4 4",
                        strokeOpacity: "0.7"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: PAD_X,
                        x2: WIDTH - PAD_X,
                        y1: yFor(O2_ALERT, O2_RANGE),
                        y2: yFor(O2_ALERT, O2_RANGE),
                        stroke: "#06B6D4",
                        strokeDasharray: "4 4",
                        strokeOpacity: "0.5"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: WIDTH - PAD_X + 2,
                        y: yFor(CH4_ALERT, CH4_RANGE) + 3,
                        className: "fill-[#EF4444] font-mono text-[9px]",
                        children: "1.25"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: WIDTH - PAD_X + 2,
                        y: yFor(O2_ALERT, O2_RANGE) + 3,
                        className: "fill-[#06B6D4] font-mono text-[9px]",
                        children: "19.5"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: "2",
                        y: PAD_Y + 4,
                        className: "fill-slate-500 font-mono text-[9px]",
                        children: "CH₄ 2%"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: "2",
                        y: HEIGHT - PAD_Y,
                        className: "fill-slate-500 font-mono text-[9px]",
                        children: "0"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: toPoints(ch4History, CH4_RANGE),
                        fill: "none",
                        stroke: "#F59E0B",
                        strokeWidth: "2",
                        strokeLinejoin: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: toPoints(o2History, O2_RANGE),
                        fill: "none",
                        stroke: "#06B6D4",
                        strokeWidth: "2",
                        strokeLinejoin: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/TrendChart.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                className: "mt-1 flex items-center justify-between font-mono text-[11px] tabular-nums",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[#F59E0B]",
                        children: [
                            "CH₄ ",
                            latestCh4.toFixed(2),
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[#06B6D4]",
                        children: [
                            "O₂ ",
                            latestO2.toFixed(1),
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/TrendChart.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/TrendChart.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/TrendChart.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ventiguard/VentiGuardApp.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VentiGuardApp",
    ()=>VentiGuardApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$CommandStrip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ventiguard/CommandStrip.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$MineMap$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ventiguard/MineMap.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$RightDrawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ventiguard/RightDrawer.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function VentiGuardApp() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TelemetryProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-screen w-screen flex-col overflow-hidden bg-[#070B14] text-slate-100",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$CommandStrip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CommandStrip"], {}, void 0, false, {
                    fileName: "[project]/components/ventiguard/VentiGuardApp.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex min-h-0 flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$MineMap$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MineMap"], {}, void 0, false, {
                            fileName: "[project]/components/ventiguard/VentiGuardApp.tsx",
                            lineNumber: 14,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ventiguard$2f$RightDrawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RightDrawer"], {}, void 0, false, {
                            fileName: "[project]/components/ventiguard/VentiGuardApp.tsx",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ventiguard/VentiGuardApp.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ventiguard/VentiGuardApp.tsx",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ventiguard/VentiGuardApp.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ventiguard/WorkerRoster.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkerRoster",
    ()=>WorkerRoster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ventiguard.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const MOTION_BADGE = {
    Moving: 'border-[#10B981]/40 text-[#10B981]',
    Stationary: 'border-slate-500/40 text-slate-300',
    Evacuating: 'border-[#F59E0B]/50 text-[#F59E0B]'
};
function WorkerRoster({ workers, sortByDistance }) {
    const { state, actions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$TelemetryContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTelemetry"])();
    const sorted = [
        ...workers
    ].sort((a, b)=>sortByDistance ? a.distanceToRefugeM - b.distanceToRefugeM : a.id.localeCompare(b.id));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-2",
        children: [
            state.filter && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between rounded-md bg-[#06B6D4]/10 px-2 py-1 text-[11px] text-[#06B6D4]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate",
                        children: [
                            "Filter: ",
                            state.filter.label
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: actions.clearFilter,
                        className: "ml-2 shrink-0 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-[#06B6D4]",
                        children: "Clear"
                    }, void 0, false, {
                        fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                lineNumber: 27,
                columnNumber: 9
            }, this),
            sorted.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "py-3 text-center text-xs text-slate-500",
                children: "No tracked workers match this view."
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                lineNumber: 39,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "flex flex-col gap-1.5",
                children: sorted.map((worker)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>actions.selectSector(worker.sectorId),
                            className: "grid w-full grid-cols-[1fr_auto] items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0D1424] px-2.5 py-2 text-left hover:border-white/[0.16] focus-visible:outline-2 focus-visible:outline-[#06B6D4]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block truncate text-xs font-medium text-slate-100",
                                            children: [
                                                worker.name,
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[10px] text-slate-500",
                                                    children: worker.id
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                                                    lineNumber: 51,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                                            lineNumber: 50,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block truncate text-[10px] text-slate-500",
                                            children: [
                                                worker.role,
                                                " • ",
                                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SECTOR_META"][worker.sectorId].depthM,
                                                "m"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                                            lineNumber: 53,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                                    lineNumber: 49,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex flex-col items-end gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `rounded border px-1.5 py-0.5 text-[10px] ${MOTION_BADGE[worker.motion]}`,
                                            children: worker.motion
                                        }, void 0, false, {
                                            fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                                            lineNumber: 58,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono text-[10px] tabular-nums text-slate-400",
                                            children: [
                                                worker.heartRate,
                                                " bpm • ",
                                                worker.distanceToRefugeM,
                                                " m"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                                            lineNumber: 61,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                                    lineNumber: 57,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                            lineNumber: 44,
                            columnNumber: 13
                        }, this)
                    }, worker.id, false, {
                        fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ventiguard/WorkerRoster.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
}),
"[project]/context/TelemetryContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TelemetryProvider",
    ()=>TelemetryProvider,
    "useTelemetry",
    ()=>useTelemetry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ventiguard.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const TelemetryContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function TelemetryProvider({ children }) {
    const [state, dispatch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducer"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["telemetryReducer"], undefined, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createInitialState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const intervalId = window.setInterval(()=>{
            dispatch({
                type: 'tick',
                nowMs: Date.now()
            });
        }, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TICK_MS"]);
        return ()=>window.clearInterval(intervalId);
    }, []);
    const timestamp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatClock"])(Date.now()), []);
    const setScenario = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((scenario)=>dispatch({
            type: 'scenario',
            scenario,
            at: timestamp()
        }), [
        timestamp
    ]);
    const setRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((role)=>dispatch({
            type: 'role',
            role
        }), []);
    const selectSector = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((sectorId)=>dispatch({
            type: 'select',
            sectorId
        }), []);
    const applyWorkerQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((text)=>dispatch({
            type: 'filter',
            filter: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseWorkerQuery"])(text),
            at: timestamp()
        }), [
        timestamp
    ]);
    const clearFilter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>dispatch({
            type: 'filter',
            filter: null,
            at: timestamp()
        }), [
        timestamp
    ]);
    const acknowledgeIncident = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((incidentId)=>dispatch({
            type: 'acknowledge',
            incidentId,
            at: timestamp()
        }), [
        timestamp
    ]);
    const runPlaybook = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((action)=>dispatch({
            type: 'playbook',
            action,
            at: timestamp()
        }), [
        timestamp
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const sectorWorkers = state.workers.filter((w)=>w.sectorId === state.selectedSectorId);
        const rosterWorkers = state.filter ? state.workers.filter((w)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["workerMatchesFilter"])(w, state.filter)) : sectorWorkers;
        return {
            state,
            incidents: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ventiguard$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deriveIncidents"])(state),
            rosterWorkers,
            actions: {
                setScenario,
                setRole,
                selectSector,
                applyWorkerQuery,
                clearFilter,
                acknowledgeIncident,
                runPlaybook
            }
        };
    }, [
        state,
        setScenario,
        setRole,
        selectSector,
        applyWorkerQuery,
        clearFilter,
        acknowledgeIncident,
        runPlaybook
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TelemetryContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/context/TelemetryContext.tsx",
        lineNumber: 118,
        columnNumber: 10
    }, this);
}
function useTelemetry() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(TelemetryContext);
    if (!context) {
        throw new Error('useTelemetry must be used inside TelemetryProvider');
    }
    return context;
}
}),
"[project]/lib/ventiguard.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FAN_LAYOUT",
    ()=>FAN_LAYOUT,
    "REFUGE_CAPACITY",
    ()=>REFUGE_CAPACITY,
    "REFUGE_POSITION",
    ()=>REFUGE_POSITION,
    "ROLES",
    ()=>ROLES,
    "ROLE_LABELS",
    ()=>ROLE_LABELS,
    "SCENARIO_LABELS",
    ()=>SCENARIO_LABELS,
    "SECTOR_IDS",
    ()=>SECTOR_IDS,
    "SECTOR_META",
    ()=>SECTOR_META,
    "SEVERITY_TONE",
    ()=>SEVERITY_TONE,
    "TICK_MS",
    ()=>TICK_MS,
    "createInitialState",
    ()=>createInitialState,
    "deriveIncidents",
    ()=>deriveIncidents,
    "formatClock",
    ()=>formatClock,
    "parseWorkerQuery",
    ()=>parseWorkerQuery,
    "stepTelemetry",
    ()=>stepTelemetry,
    "telemetryReducer",
    ()=>telemetryReducer,
    "workerMatchesFilter",
    ()=>workerMatchesFilter
]);
const TICK_MS = 1000;
const REFUGE_CAPACITY = 20;
const REFUGE_BASE_OCCUPANTS = 2;
const FAN_MAX_RPM = 2850;
const ROLES = [
    'safety',
    'ventilation',
    'rescue'
];
const ROLE_LABELS = {
    safety: 'Safety Officer',
    ventilation: 'Ventilation Eng',
    rescue: 'Rescue Lead'
};
const SCENARIO_LABELS = {
    normal: 'Normal Shift',
    methane: 'Sector 4B Methane Surge',
    outage: 'Main Grid Outage'
};
const SECTOR_IDS = [
    'L1-INTAKE',
    'L2-NORTH',
    'L3-4B',
    'L3-4C'
];
const SECTOR_META = {
    'L1-INTAKE': {
        name: 'Main Intake & Haulage',
        depthM: -180,
        position: {
            x: 330,
            y: 150
        }
    },
    'L2-NORTH': {
        name: 'North Drift & Crusher Station',
        depthM: -340,
        position: {
            x: 520,
            y: 270
        }
    },
    'L3-4B': {
        name: 'Sector 4B Deep Extraction Face',
        depthM: -520,
        position: {
            x: 560,
            y: 390
        }
    },
    'L3-4C': {
        name: 'Sector 4C East Gallery & Refuge Chamber 4',
        depthM: -520,
        position: {
            x: 760,
            y: 390
        }
    }
};
const REFUGE_POSITION = SECTOR_META['L3-4C'].position;
const FAN_LAYOUT = [
    {
        id: 'V-01',
        sectorId: 'L1-INTAKE',
        position: {
            x: 230,
            y: 150
        }
    },
    {
        id: 'V-02',
        sectorId: 'L2-NORTH',
        position: {
            x: 800,
            y: 270
        }
    },
    {
        id: 'V-03',
        sectorId: 'L2-NORTH',
        position: {
            x: 300,
            y: 270
        }
    },
    {
        id: 'V-04',
        sectorId: 'L3-4B',
        position: {
            x: 470,
            y: 390
        }
    }
];
const BASE_DISTANCE_M = {
    'L1-INTAKE': 520,
    'L2-NORTH': 330,
    'L3-4B': 44,
    'L3-4C': 6
};
const WORKER_ROSTER = [
    {
        id: 'UWB-041',
        name: 'Daniel Reyes',
        role: 'Shotfirer',
        sectorId: 'L3-4B'
    },
    {
        id: 'UWB-044',
        name: 'Priya Nair',
        role: 'Continuous Miner Op',
        sectorId: 'L3-4B'
    },
    {
        id: 'UWB-045',
        name: 'Marcus Hill',
        role: 'Roof Bolter',
        sectorId: 'L3-4B'
    },
    {
        id: 'UWB-047',
        name: 'Tomás Ruiz',
        role: 'Haulage Driver',
        sectorId: 'L3-4B'
    },
    {
        id: 'UWB-048',
        name: 'Aisha Bello',
        role: 'Electrician',
        sectorId: 'L3-4B'
    },
    {
        id: 'UWB-051',
        name: 'Lukas Weber',
        role: 'Ventilation Tech',
        sectorId: 'L3-4B'
    },
    {
        id: 'UWB-022',
        name: 'Helen Park',
        role: 'Crusher Operator',
        sectorId: 'L2-NORTH'
    },
    {
        id: 'UWB-026',
        name: 'Sam Okoye',
        role: 'Pump Mechanic',
        sectorId: 'L2-NORTH'
    },
    {
        id: 'UWB-012',
        name: 'Jonah Clarke',
        role: 'Haulage Supervisor',
        sectorId: 'L1-INTAKE'
    },
    {
        id: 'UWB-014',
        name: 'Grace Mensah',
        role: 'Surveyor',
        sectorId: 'L1-INTAKE'
    },
    {
        id: 'UWB-061',
        name: 'Ivan Petrov',
        role: 'Rescue Member',
        sectorId: 'L3-4C'
    },
    {
        id: 'UWB-063',
        name: 'Nadia Haddad',
        role: 'Refuge Attendant',
        sectorId: 'L3-4C'
    }
];
const SEVERITY_TONE = {
    nominal: {
        label: 'NOMINAL',
        hex: '#10B981',
        text: 'text-[#10B981]',
        border: 'border-[#10B981]/40',
        bg: 'bg-[#10B981]/10'
    },
    warning: {
        label: 'WARNING',
        hex: '#F59E0B',
        text: 'text-[#F59E0B]',
        border: 'border-[#F59E0B]/40',
        bg: 'bg-[#F59E0B]/10'
    },
    critical: {
        label: 'CRITICAL',
        hex: '#EF4444',
        text: 'text-[#EF4444]',
        border: 'border-[#EF4444]/50',
        bg: 'bg-[#EF4444]/10'
    }
};
const SEVERITY_RANK = {
    critical: 0,
    warning: 1,
    nominal: 2
};
const HISTORY_LENGTH = 30;
const lerp = (from, to, amount)=>from + (to - from) * amount;
const clamp = (value, min, max)=>Math.min(max, Math.max(min, value));
const round = (value, digits = 0)=>{
    const factor = 10 ** digits;
    return Math.round(value * factor) / factor;
};
const noise = (tick, seed)=>(Math.sin(tick * 0.9 + seed) + Math.sin(tick * 0.37 + seed * 1.7)) / 2;
function homePosition(index, sectorId) {
    const origin = SECTOR_META[sectorId].position;
    return {
        x: origin.x + (index % 3 - 1) * 30,
        y: origin.y + (Math.floor(index / 3) % 2 === 0 ? -18 : 18)
    };
}
function readingsFor(id, ramps, tick) {
    const n = (seed)=>noise(tick, seed);
    switch(id){
        case 'L1-INTAKE':
            return {
                ch4: Math.max(0, round(0.03 + 0.01 * n(1), 2)),
                o2: round(20.8 + 0.1 * n(2), 1),
                co2: round(420 + 15 * n(3)),
                co: round(2 + 0.5 * n(4), 1),
                velocity: round(4.2 + 0.2 * n(5), 2),
                tempC: round(24 + 0.4 * n(6), 1)
            };
        case 'L2-NORTH':
            {
                const drift = ramps.drift;
                return {
                    ch4: Math.max(0, round(0.05 + 0.02 * n(7), 2)),
                    o2: round(20.6 + 0.1 * n(8), 1),
                    co2: round(420 + 2820 * drift + 40 * n(9)),
                    co: round(3 + n(10), 1),
                    velocity: round(1.8 + 0.1 * n(11), 2),
                    tempC: round(26 + 0.3 * n(12), 1)
                };
            }
        case 'L3-4B':
            {
                const m = ramps.methane;
                return {
                    ch4: Math.max(0, round(0.22 + 1.23 * m + 0.03 * n(13), 2)),
                    o2: round(20.9 - 1.8 * m + 0.08 * n(14), 1),
                    co2: round(900 + 600 * m + 30 * n(15)),
                    co: round(3 + 19 * m + 0.5 * n(16), 1),
                    velocity: round(1.1 - 0.4 * m + 0.05 * n(17), 2),
                    tempC: round(31 + 2 * m + 0.2 * n(18), 1)
                };
            }
        case 'L3-4C':
            return {
                ch4: Math.max(0, round(0.01 + 0.005 * n(19), 2)),
                o2: round(20.9 + 0.05 * n(20), 2),
                co2: round(410 + 10 * n(21)),
                co: round(0.5 + 0.2 * n(22), 1),
                velocity: round(0.2 + 0.05 * n(23), 2),
                tempC: round(22 + 0.2 * n(24), 1)
            };
    }
}
function severityFor(id, reading) {
    if (id === 'L3-4B') {
        if (reading.ch4 >= 1.25 || reading.o2 < 19.5) return 'critical';
        if (reading.ch4 >= 0.5 || reading.o2 < 20) return 'warning';
        return 'nominal';
    }
    if (id === 'L2-NORTH') return reading.co2 >= 2500 ? 'warning' : 'nominal';
    if (id === 'L3-4C') return reading.o2 < 19.5 ? 'critical' : 'nominal';
    return 'nominal';
}
function pushHistory(history, value) {
    return [
        ...history,
        value
    ].slice(-HISTORY_LENGTH);
}
function buildSectors(previous, ramps, tick) {
    const sectors = {};
    for (const id of SECTOR_IDS){
        const reading = readingsFor(id, ramps, tick);
        const prior = previous?.[id];
        sectors[id] = {
            id,
            name: SECTOR_META[id].name,
            depthM: SECTOR_META[id].depthM,
            reading,
            ch4History: pushHistory(prior?.ch4History ?? [], reading.ch4),
            o2History: pushHistory(prior?.o2History ?? [], reading.o2),
            severity: severityFor(id, reading)
        };
    }
    return sectors;
}
function stepRamps(ramps, scenario) {
    if (scenario === 'normal') return {
        methane: 0,
        drift: 0,
        outage: 0
    };
    const targetMethane = scenario === 'methane' ? 1 : ramps.methane;
    const targetOutage = scenario === 'outage' ? 1 : ramps.outage;
    return {
        methane: lerp(ramps.methane, targetMethane, 0.2),
        drift: lerp(ramps.drift, 1, 0.2),
        outage: lerp(ramps.outage, targetOutage, 0.2)
    };
}
function stepFans(previous, ramps, tick) {
    const mainsScale = 1 - 0.5 * ramps.outage;
    return previous.map((fan)=>{
        const seed = Number(fan.id.slice(-1));
        const computed = fan.id === 'V-04' ? Math.min(FAN_MAX_RPM, 1200 + 1650 * ramps.methane + 8 * noise(tick, seed)) : (fan.id === 'V-01' ? 1480 : fan.id === 'V-02' ? 1500 : 1100) * mainsScale * (1 + 0.01 * noise(tick, seed));
        return {
            ...fan,
            rpm: Math.round(fan.locked ? FAN_MAX_RPM : computed)
        };
    });
}
function stepWorkers(previous, ramps, tick) {
    return previous.map((worker, index)=>{
        const evacuating = worker.sectorId === 'L3-4B' && ramps.methane > 0.5;
        const restDistance = BASE_DISTANCE_M[worker.sectorId] + index % 3 * 4;
        const distanceToRefugeM = evacuating ? Math.max(6, Math.round(worker.distanceToRefugeM - 4)) : Math.round(lerp(worker.distanceToRefugeM, restDistance, 0.3));
        const motion = evacuating ? 'Evacuating' : (tick + index) % 4 === 0 ? 'Stationary' : 'Moving';
        const target = evacuating ? {
            x: REFUGE_POSITION.x + (index % 5 - 2) * 11,
            y: REFUGE_POSITION.y + (Math.floor(index / 5) - 1) * 11
        } : homePosition(index, worker.sectorId);
        const pace = evacuating ? 0.12 : 0.2;
        const restingHeartRate = 74 + index * 7 % 14;
        const heartTarget = restingHeartRate + (evacuating ? 42 * ramps.methane : 0) + 3 * noise(tick, index + 30);
        return {
            ...worker,
            motion,
            distanceToRefugeM,
            heartRate: Math.round(lerp(worker.heartRate, heartTarget, 0.5)),
            batteryPct: round(Math.max(0, worker.batteryPct - 0.01), 2),
            position: {
                x: round(lerp(worker.position.x, target.x, pace), 1),
                y: round(lerp(worker.position.y, target.y, pace), 1)
            }
        };
    });
}
function stepPower(previous, ramps, tick) {
    const batteryPct = round(clamp(previous.batteryPct - ramps.outage * 0.04, 0, 100), 2);
    return {
        gridKw: Math.round(lerp(previous.gridKw, (1 - ramps.outage) * (6240 + 120 * noise(tick, 4)), 0.3)),
        gridOnline: ramps.outage < 0.5,
        batteryPct,
        batteryRuntimeH: round(14.5 * batteryPct / 94.2, 1),
        nodeBatteryPct: Math.round(clamp(100 - 82 * ramps.drift - 15 * ramps.outage, 0, 100))
    };
}
function appendLog(state, text, tone, time) {
    const entry = {
        id: state.nextLogId,
        time,
        text,
        tone
    };
    return {
        ...state,
        nextLogId: state.nextLogId + 1,
        log: [
            entry,
            ...state.log
        ].slice(0, 60)
    };
}
function formatClock(ms, timeZone) {
    return new Date(ms).toLocaleTimeString('en-GB', {
        hour12: false,
        timeZone
    });
}
function createInitialState() {
    const initialRamps = {
        methane: 1,
        drift: 1,
        outage: 0
    };
    let sectors = null;
    for(let tick = -HISTORY_LENGTH + 1; tick <= 0; tick++){
        sectors = buildSectors(sectors, initialRamps, tick);
    }
    const workers = WORKER_ROSTER.map((entry, index)=>({
            ...entry,
            heartRate: 74 + index * 7 % 14,
            motion: 'Moving',
            distanceToRefugeM: BASE_DISTANCE_M[entry.sectorId] + index % 3 * 4,
            batteryPct: 96 - index * 3,
            position: homePosition(index, entry.sectorId)
        }));
    const fans = FAN_LAYOUT.map((fan)=>({
            ...fan,
            rpm: 0,
            locked: false
        }));
    const base = {
        tick: 0,
        nowMs: null,
        scenario: 'methane',
        role: 'safety',
        selectedSectorId: 'L3-4B',
        ramps: initialRamps,
        sectors: sectors,
        fans: stepFans(fans, initialRamps, 0),
        workers,
        power: {
            gridKw: 6240,
            gridOnline: true,
            batteryPct: 94.2,
            batteryRuntimeH: 14.5,
            nodeBatteryPct: 18
        },
        filter: null,
        acknowledgedIncidents: [],
        rescueDispatched: false,
        log: [],
        nextLogId: 1
    };
    const withSystemLog = appendLog(base, 'Telemetry link established — 4 sectors, 12 UWB beacons', 'info', '--:--:--');
    return appendLog(withSystemLog, 'Sector 4B methane surge detected — Incident #402 opened', 'critical', '--:--:--');
}
function stepTelemetry(state, nowMs) {
    const tick = state.tick + 1;
    const ramps = stepRamps(state.ramps, state.scenario);
    return {
        ...state,
        tick,
        nowMs,
        ramps,
        sectors: buildSectors(state.sectors, ramps, tick),
        fans: stepFans(state.fans, ramps, tick),
        workers: stepWorkers(state.workers, ramps, tick),
        power: stepPower(state.power, ramps, tick)
    };
}
const SCENARIO_LOG = {
    normal: {
        text: 'Normal shift restored — all levels nominal',
        tone: 'nominal'
    },
    methane: {
        text: 'Simulated Sector 4B methane surge initiated',
        tone: 'critical'
    },
    outage: {
        text: 'Main grid outage simulated — battery backup only',
        tone: 'warning'
    }
};
function telemetryReducer(state, action) {
    switch(action.type){
        case 'tick':
            return stepTelemetry(state, action.nowMs);
        case 'scenario':
            {
                const log = SCENARIO_LOG[action.scenario];
                return appendLog({
                    ...state,
                    scenario: action.scenario
                }, log.text, log.tone, action.at);
            }
        case 'role':
            return {
                ...state,
                role: action.role
            };
        case 'select':
            return {
                ...state,
                selectedSectorId: action.sectorId
            };
        case 'filter':
            {
                const next = {
                    ...state,
                    filter: action.filter
                };
                return action.filter ? appendLog(next, `Roster filter applied: ${action.filter.label}`, 'info', action.at) : next;
            }
        case 'acknowledge':
            return appendLog({
                ...state,
                acknowledgedIncidents: [
                    ...state.acknowledgedIncidents,
                    action.incidentId
                ]
            }, `Incident #${action.incidentId} acknowledged`, 'info', action.at);
        case 'playbook':
            return applyPlaybook(state, action.action, action.at);
    }
}
function applyPlaybook(state, action, at) {
    switch(action){
        case 'strobes':
            return appendLog(state, 'Sector strobes & sirens triggered — Sector 4B (-520m)', 'warning', at);
        case 'lockFan':
            {
                const fans = state.fans.map((fan)=>fan.id === 'V-04' ? {
                        ...fan,
                        locked: true
                    } : fan);
                return appendLog({
                    ...state,
                    fans
                }, 'Fan V-04 locked at 100% override', 'warning', at);
            }
        case 'dispatchRescue':
            return appendLog({
                ...state,
                rescueDispatched: true
            }, 'Rescue Team Alpha dispatched to Sector 4B', 'critical', at);
    }
}
function parseWorkerQuery(text) {
    const query = text.trim().toLowerCase();
    if (!query) return null;
    const sectorId = /4\s*b/.test(query) ? 'L3-4B' : /4\s*c|refuge/.test(query) ? 'L3-4C' : /-?340|level 2|\bl2\b|north/.test(query) ? 'L2-NORTH' : /-?180|level 1|\bl1\b|intake/.test(query) ? 'L1-INTAKE' : undefined;
    const distanceMatch = query.match(/(\d+)\s*m\b/);
    const maxDistanceM = distanceMatch ? Number(distanceMatch[1]) : undefined;
    const motion = /evacuat/.test(query) ? 'Evacuating' : /stationary/.test(query) ? 'Stationary' : /moving/.test(query) ? 'Moving' : undefined;
    if (!sectorId && maxDistanceM === undefined && !motion) return null;
    const parts = [
        sectorId ? SECTOR_META[sectorId].name : null,
        maxDistanceM !== undefined ? `≤ ${maxDistanceM} m to refuge` : null,
        motion ?? null
    ].filter(Boolean);
    return {
        label: parts.join(' • '),
        sectorId,
        maxDistanceM,
        motion
    };
}
function workerMatchesFilter(worker, filter) {
    if (!filter) return true;
    if (filter.sectorId && worker.sectorId !== filter.sectorId) return false;
    if (filter.maxDistanceM !== undefined && worker.distanceToRefugeM > filter.maxDistanceM) return false;
    if (filter.motion && worker.motion !== filter.motion) return false;
    return true;
}
function deriveIncidents(state) {
    const incidents = [];
    const breach = state.sectors['L3-4B'];
    if (breach.severity !== 'nominal') {
        const fan = state.fans.find((f)=>f.id === 'V-04');
        const inRadius = state.workers.filter((w)=>w.sectorId === 'L3-4B').length;
        incidents.push({
            id: 402,
            sectorId: 'L3-4B',
            severity: breach.severity,
            title: breach.severity === 'critical' ? 'INCIDENT #402 • SECTOR 4B (-520m) METHANE SURGE' : 'INCIDENT #402 • SECTOR 4B (-520m) GAS DRIFT',
            metrics: [
                `${breach.reading.ch4.toFixed(2)}% CH₄`,
                `O₂ ${breach.reading.o2.toFixed(1)}%`,
                `${inRadius} Workers in Radius`,
                `Fan V-04 ${fan?.locked ? 'Locked at 100%' : 'Auto-Boosted'}`
            ]
        });
    }
    const north = state.sectors['L2-NORTH'];
    if (north.severity !== 'nominal') {
        incidents.push({
            id: 318,
            sectorId: 'L2-NORTH',
            severity: north.severity,
            title: 'DRIFT ALERT • LEVEL 2 (-340m) CO₂ & NODE BATTERY',
            metrics: [
                `CO₂ ${Math.round(north.reading.co2).toLocaleString('en-US')} ppm`,
                `Relay Node B at ${state.power.nodeBatteryPct}% Battery`
            ]
        });
    }
    if (!state.power.gridOnline) {
        incidents.push({
            id: 77,
            sectorId: 'L1-INTAKE',
            severity: 'critical',
            title: 'MAIN GRID OUTAGE • SURFACE SUBSTATION',
            metrics: [
                'Battery Backup Only',
                `${state.power.batteryPct.toFixed(1)}% • ${state.power.batteryRuntimeH} h runtime`
            ]
        });
    }
    const refuge = state.sectors['L3-4C'];
    const occupied = REFUGE_BASE_OCCUPANTS + state.workers.filter((w)=>w.sectorId === 'L3-4C' || w.motion === 'Evacuating' && w.distanceToRefugeM <= 8).length;
    incidents.push({
        id: 12,
        sectorId: 'L3-4C',
        severity: refuge.severity,
        title: 'REFUGE CHAMBER 4 (-520m) READY',
        metrics: [
            'Positive Pressure Active',
            `O₂ ${refuge.reading.o2.toFixed(1)}%`,
            `Capacity ${occupied}/${REFUGE_CAPACITY}`
        ]
    });
    return incidents.sort((a, b)=>SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]);
}
}),
];

//# sourceMappingURL=_0k6y2ohxjdfra._.js.map