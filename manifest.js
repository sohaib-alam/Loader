{
  "$schema": "https://developer.microsoft.com/json-schemas/spfx/client-side-web-part-manifest.schema.json",
  "id": "b2f1e9b2-4a3c-4d7e-9c6f-1a2b3c4d5e6f",
  "alias": "HelloWorldWebPart",
  "componentType": "WebPart",

  "version": "*",
  "manifestVersion": 2,

  "requiresCustomScript": false,
  "supportedHosts": ["SharePointWebPart", "TeamsPersonalApp", "TeamsTab"],
  "supportsThemeVariants": true,

  "preconfiguredEntries": [
    {
      "groupId": "5c03119e-3074-46fd-976b-c60198311f70",
      "group": {
        "default": "Under Development",
        "en-us": "Under Development"
      },
      "title": {
        "default": "HelloWorld",
        "en-us": "HelloWorld"
      },
      "description": {
        "default": "HelloWorld description",
        "en-us": "HelloWorld description"
      },
      "officeFabricIconFontName": "Page",
      "properties": {
        "description": "HelloWorld",
        "isDarkTheme": false,
        "environmentMessage": "",
        "hasTeamsContext": false,
        "userDisplayName": ""
      }
    }
  ]
}
