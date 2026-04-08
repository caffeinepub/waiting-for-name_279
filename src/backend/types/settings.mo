import Common "common";

module {
  public type SocialLinks = {
    instagram : Text;
    tiktok : Text;
    twitter : Text;
  };

  public type Settings = {
    storeName : Text;
    tagline : Text;
    featuredCollection : Text;
    contactEmail : Text;
    socialLinks : SocialLinks;
  };
};
