import { create } from "zustand";
import { devtools } from "zustand/middleware";

export interface UserSettingsData {
  theme: "light" | "dark" | "system";
  emailNotifications: boolean;
  pushNotifications: boolean;
  defaultLanguage: string;
  defaultSpeakerIdentification: boolean;
  defaultTranscriptionMode: string;
  preferences: {
    customDictionary?: string[];
    [key: string]: unknown;
  };
}

interface SettingsState extends UserSettingsData {
  isLoading: boolean;
  error: string | null;
  hasLoaded: boolean;

  fetchSettings: () => Promise<void>;
  updateSetting: (key: keyof UserSettingsData, value: UserSettingsData[keyof UserSettingsData]) => Promise<void>;
  updatePreference: (key: string, value: unknown) => Promise<void>;
  saveSettings: (data: Partial<UserSettingsData>) => Promise<void>;
}

const defaultSettings: UserSettingsData = {
  theme: "system",
  emailNotifications: true,
  pushNotifications: true,
  defaultLanguage: "en",
  defaultSpeakerIdentification: true,
  defaultTranscriptionMode: "standard",
  preferences: {},
};

function isSettingsResult(
  value: unknown,
): value is { success: true; data: Partial<UserSettingsData> } {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    value.success === true &&
    "data" in value &&
    typeof value.data === "object" &&
    value.data !== null &&
    !Array.isArray(value.data)
  );
}

let pendingSettingsFetch: Promise<void> | null = null;

export const useSettingsStore = create<SettingsState>()(
  devtools(
    (set, get) => ({
      ...defaultSettings,
      isLoading: false,
      error: null,
      hasLoaded: false,

      fetchSettings: async () => {
        if (get().hasLoaded && !get().error) return;
        if (pendingSettingsFetch) return pendingSettingsFetch;

        pendingSettingsFetch = (async () => {
          set({ isLoading: true });
          try {
            const res = await fetch("/api/settings");
            if (!res.ok) {
              throw new Error(`HTTP ${res.status}`);
            }

            const result: unknown = await res.json();
            if (!isSettingsResult(result)) {
              throw new Error("Invalid settings response");
            }

            set({
              theme: result.data.theme || defaultSettings.theme,
              emailNotifications:
                result.data.emailNotifications ??
                defaultSettings.emailNotifications,
              pushNotifications:
                result.data.pushNotifications ?? defaultSettings.pushNotifications,
              defaultLanguage:
                result.data.defaultLanguage || defaultSettings.defaultLanguage,
              defaultSpeakerIdentification:
                result.data.defaultSpeakerIdentification ??
                defaultSettings.defaultSpeakerIdentification,
              defaultTranscriptionMode:
                result.data.defaultTranscriptionMode ||
                defaultSettings.defaultTranscriptionMode,
              preferences: result.data.preferences || defaultSettings.preferences,
              hasLoaded: true,
              error: null,
            });
          } catch (error) {
            console.error("Error fetching settings:", error);
            const message =
              error instanceof Error && error.message.startsWith("HTTP ")
                ? `Saved settings are unavailable (${error.message}). The app will use defaults for now.`
                : "Saved settings could not be loaded. The app will use defaults for now.";
            set({ error: message, hasLoaded: true });
          } finally {
            set({ isLoading: false });
          }
        })();

        try {
          await pendingSettingsFetch;
        } finally {
          pendingSettingsFetch = null;
        }
      },

      updateSetting: async (key, value) => {
        set({ [key]: value });
        await get().saveSettings({ [key]: value });
      },

      updatePreference: async (key, value) => {
        const currentPrefs = get().preferences;
        const newPrefs = {
          ...currentPrefs,
          [key]: value,
        };
        set({ preferences: newPrefs });
        await get().saveSettings({ preferences: newPrefs });
      },

      saveSettings: async (data) => {
        set({ isLoading: true, error: null });
        try {
          const res = await fetch("/api/settings", {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error("Failed to save settings");
          const result = await res.json();
          if (result.success && result.data) {
            set({
              theme: result.data.theme,
              emailNotifications: result.data.emailNotifications,
              pushNotifications: result.data.pushNotifications,
              defaultLanguage: result.data.defaultLanguage,
              defaultSpeakerIdentification: result.data.defaultSpeakerIdentification,
              defaultTranscriptionMode: result.data.defaultTranscriptionMode,
              preferences: result.data.preferences,
            });
          }
        } catch (error) {
          console.error("Error saving settings:", error);
          set({ error: "Failed to save settings to server" });
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    { name: "settings-store" }
  )
);
