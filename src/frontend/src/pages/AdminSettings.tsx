import { AuthGuard } from "@/components/AuthGuard";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { AlertCircle, Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import type { Settings } from "../backend";

const defaultSettings: Settings = {
  storeName: "",
  tagline: "",
  featuredCollection: "",
  contactEmail: "",
  socialLinks: { instagram: "", tiktok: "", twitter: "" },
};

function SettingsForm({ initial }: { initial: Settings }) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  const [form, setForm] = useState<Settings>(initial);

  // sync if initial changes (e.g. after load)
  useEffect(() => {
    setForm(initial);
  }, [initial]);

  function setField(field: keyof Omit<Settings, "socialLinks">, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function setSocial(field: keyof Settings["socialLinks"], value: string) {
    setForm((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [field]: value },
    }));
  }

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.saveSettings(form);
    },
    onSuccess: () => {
      toast.success("Settings saved!");
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
    onError: () => {
      toast.error("Failed to save settings. Please try again.");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    saveMutation.mutate();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
      data-ocid="settings-form"
    >
      {/* Store Info */}
      <div className="bg-card border border-border rounded-sm p-6">
        <h2 className="font-display font-black uppercase tracking-wide text-foreground text-sm mb-6 pb-3 border-b border-border">
          Store Information
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label
              htmlFor="storeName"
              className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground"
            >
              Store Name
            </Label>
            <Input
              id="storeName"
              data-ocid="input-store-name"
              value={form.storeName}
              onChange={(e) => setField("storeName", e.target.value)}
              placeholder="Rocher SNB"
              className="font-body bg-background border-border focus:border-accent"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="tagline"
              className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground"
            >
              Tagline
            </Label>
            <Input
              id="tagline"
              data-ocid="input-tagline"
              value={form.tagline}
              onChange={(e) => setField("tagline", e.target.value)}
              placeholder="Urban Arsenal // Shaping Street Culture"
              className="font-body bg-background border-border focus:border-accent"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="featuredCollection"
              className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground"
            >
              Featured Collection
            </Label>
            <Input
              id="featuredCollection"
              data-ocid="input-featured-collection"
              value={form.featuredCollection}
              onChange={(e) => setField("featuredCollection", e.target.value)}
              placeholder="Urban Arsenal"
              className="font-body bg-background border-border focus:border-accent"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="contactEmail"
              className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground"
            >
              Contact Email
            </Label>
            <Input
              id="contactEmail"
              type="email"
              data-ocid="input-contact-email"
              value={form.contactEmail}
              onChange={(e) => setField("contactEmail", e.target.value)}
              placeholder="contact@rochersnb.com"
              className="font-body bg-background border-border focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="bg-card border border-border rounded-sm p-6">
        <h2 className="font-display font-black uppercase tracking-wide text-foreground text-sm mb-6 pb-3 border-b border-border">
          Social Links
        </h2>
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="space-y-2">
            <Label
              htmlFor="instagram"
              className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground"
            >
              Instagram URL
            </Label>
            <Input
              id="instagram"
              data-ocid="input-instagram"
              value={form.socialLinks.instagram}
              onChange={(e) => setSocial("instagram", e.target.value)}
              placeholder="https://instagram.com/rochersnb"
              className="font-body bg-background border-border focus:border-accent"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="tiktok"
              className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground"
            >
              TikTok URL
            </Label>
            <Input
              id="tiktok"
              data-ocid="input-tiktok"
              value={form.socialLinks.tiktok}
              onChange={(e) => setSocial("tiktok", e.target.value)}
              placeholder="https://tiktok.com/@rochersnb"
              className="font-body bg-background border-border focus:border-accent"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="twitter"
              className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground"
            >
              Twitter / X URL
            </Label>
            <Input
              id="twitter"
              data-ocid="input-twitter"
              value={form.socialLinks.twitter}
              onChange={(e) => setSocial("twitter", e.target.value)}
              placeholder="https://twitter.com/rochersnb"
              className="font-body bg-background border-border focus:border-accent"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Link
          to="/admin"
          className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors duration-200"
        >
          ← Dashboard
        </Link>
        <Button
          type="submit"
          data-ocid="save-settings-btn"
          disabled={saveMutation.isPending}
          className="font-display font-black uppercase tracking-widest text-sm px-8 py-3 h-auto bg-accent text-background hover:bg-accent/90 neon-glow transition-smooth gap-2"
        >
          {saveMutation.isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function AdminSettingsContent() {
  const { actor, isFetching } = useActor(createActor);

  const settingsQuery = useQuery<Settings | null>({
    queryKey: ["settings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSettings();
    },
    enabled: !!actor && !isFetching,
  });

  const initial: Settings = settingsQuery.data ?? defaultSettings;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2">
          Admin Panel
        </p>
        <h1 className="font-display text-4xl font-black uppercase tracking-tight text-foreground">
          SETTINGS
        </h1>
      </div>

      {settingsQuery.isError && (
        <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/30 rounded-sm px-4 py-3 mb-6">
          <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
          <p className="font-body text-sm text-destructive">
            Failed to load settings.
          </p>
        </div>
      )}

      {settingsQuery.isLoading ? (
        <div className="space-y-4" data-ocid="settings-skeleton">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <Skeleton key={i} className="h-12 w-full rounded-sm" />
          ))}
        </div>
      ) : (
        <SettingsForm initial={initial} />
      )}
    </div>
  );
}

export default function AdminSettings() {
  return (
    <AuthGuard>
      <Layout>
        <AdminSettingsContent />
      </Layout>
    </AuthGuard>
  );
}
