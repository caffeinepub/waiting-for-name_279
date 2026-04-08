import SettingsLib "../lib/settings";

mixin (state : { var current : ?SettingsLib.Settings }) {
  public query func getSettings() : async ?SettingsLib.Settings {
    SettingsLib.getSettings(state);
  };

  public shared func saveSettings(input : SettingsLib.Settings) : async () {
    SettingsLib.saveSettings(state, input);
  };
};
