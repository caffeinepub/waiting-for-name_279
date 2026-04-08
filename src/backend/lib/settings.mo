import SettingsTypes "../types/settings";

module {
  public type Settings = SettingsTypes.Settings;

  public func getSettings(state : { var current : ?Settings }) : ?Settings {
    state.current;
  };

  public func saveSettings(state : { var current : ?Settings }, input : Settings) {
    state.current := ?input;
  };
};
