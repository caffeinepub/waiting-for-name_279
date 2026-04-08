import { j as jsxRuntimeExports, r as reactExports, u as useQueryClient, L as Link } from "./index-BTc_iT5X.js";
import { A as AuthGuard, S as Skeleton } from "./skeleton-CIfmWEeD.js";
import { c as createLucideIcon, e as cn, g as createSlot, L as Layout, u as useActor, a as useQuery, d as useMutation, B as Button, b as createActor } from "./Layout-gOYNAxzv.js";
import { u as ue } from "./index-BizF_nCT.js";
import { C as CircleAlert } from "./circle-alert-CQGc4vpb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
const defaultSettings = {
  storeName: "",
  tagline: "",
  featuredCollection: "",
  contactEmail: "",
  socialLinks: { instagram: "", tiktok: "", twitter: "" }
};
function SettingsForm({ initial }) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const [form, setForm] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    setForm(initial);
  }, [initial]);
  function setField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  function setSocial(field, value) {
    setForm((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [field]: value }
    }));
  }
  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.saveSettings(form);
    },
    onSuccess: () => {
      ue.success("Settings saved!");
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
    onError: () => {
      ue.error("Failed to save settings. Please try again.");
    }
  });
  function handleSubmit(e) {
    e.preventDefault();
    saveMutation.mutate();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "space-y-8",
      "data-ocid": "settings-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-sm p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black uppercase tracking-wide text-foreground text-sm mb-6 pb-3 border-b border-border", children: "Store Information" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "storeName",
                  className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground",
                  children: "Store Name"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "storeName",
                  "data-ocid": "input-store-name",
                  value: form.storeName,
                  onChange: (e) => setField("storeName", e.target.value),
                  placeholder: "Rocher SNB",
                  className: "font-body bg-background border-border focus:border-accent"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "tagline",
                  className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground",
                  children: "Tagline"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "tagline",
                  "data-ocid": "input-tagline",
                  value: form.tagline,
                  onChange: (e) => setField("tagline", e.target.value),
                  placeholder: "Urban Arsenal // Shaping Street Culture",
                  className: "font-body bg-background border-border focus:border-accent"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "featuredCollection",
                  className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground",
                  children: "Featured Collection"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "featuredCollection",
                  "data-ocid": "input-featured-collection",
                  value: form.featuredCollection,
                  onChange: (e) => setField("featuredCollection", e.target.value),
                  placeholder: "Urban Arsenal",
                  className: "font-body bg-background border-border focus:border-accent"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "contactEmail",
                  className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground",
                  children: "Contact Email"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "contactEmail",
                  type: "email",
                  "data-ocid": "input-contact-email",
                  value: form.contactEmail,
                  onChange: (e) => setField("contactEmail", e.target.value),
                  placeholder: "contact@rochersnb.com",
                  className: "font-body bg-background border-border focus:border-accent"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-sm p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black uppercase tracking-wide text-foreground text-sm mb-6 pb-3 border-b border-border", children: "Social Links" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "instagram",
                  className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground",
                  children: "Instagram URL"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "instagram",
                  "data-ocid": "input-instagram",
                  value: form.socialLinks.instagram,
                  onChange: (e) => setSocial("instagram", e.target.value),
                  placeholder: "https://instagram.com/rochersnb",
                  className: "font-body bg-background border-border focus:border-accent"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "tiktok",
                  className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground",
                  children: "TikTok URL"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "tiktok",
                  "data-ocid": "input-tiktok",
                  value: form.socialLinks.tiktok,
                  onChange: (e) => setSocial("tiktok", e.target.value),
                  placeholder: "https://tiktok.com/@rochersnb",
                  className: "font-body bg-background border-border focus:border-accent"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "twitter",
                  className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground",
                  children: "Twitter / X URL"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "twitter",
                  "data-ocid": "input-twitter",
                  value: form.socialLinks.twitter,
                  onChange: (e) => setSocial("twitter", e.target.value),
                  placeholder: "https://twitter.com/rochersnb",
                  className: "font-body bg-background border-border focus:border-accent"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/admin",
              className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors duration-200",
              children: "← Dashboard"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              "data-ocid": "save-settings-btn",
              disabled: saveMutation.isPending,
              className: "font-display font-black uppercase tracking-widest text-sm px-8 py-3 h-auto bg-accent text-background hover:bg-accent/90 neon-glow transition-smooth gap-2",
              children: saveMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                "Saving..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
                "Save Changes"
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function AdminSettingsContent() {
  const { actor, isFetching } = useActor(createActor);
  const settingsQuery = useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSettings();
    },
    enabled: !!actor && !isFetching
  });
  const initial = settingsQuery.data ?? defaultSettings;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2", children: "Admin Panel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-black uppercase tracking-tight text-foreground", children: "SETTINGS" })
    ] }),
    settingsQuery.isError && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-destructive/10 border border-destructive/30 rounded-sm px-4 py-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-destructive", children: "Failed to load settings." })
    ] }),
    settingsQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "settings-skeleton", children: Array.from({ length: 4 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-sm" }, i)
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsForm, { initial })
  ] });
}
function AdminSettings() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthGuard, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminSettingsContent, {}) }) });
}
export {
  AdminSettings as default
};
