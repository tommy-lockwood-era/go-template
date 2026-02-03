# Font Files & Types

There are a few metrics to consider even when you've already decided on a font that you want to use.

## Font File Formats

There are several kinds of files that you will come across when dealing with fonts. The most common ones are covered here. There are more, but the others are not relevant for website development.

- **.woff2** - the modern standard for websites, supported by roughly 98% of web browsers. Any modern browser fully supports .woff2
- **.woff** - an older version of .woff2 only necessary to support some older browsers such as Internet Explorer versions 9-11 or older versions of Safari or Firefox
- **.ttf** - recommended for desktop use or for some design tools but is much larger than WOFF2 or WOFF and is thus highly discouraged for web use
- **.eot** - a much older proprietary Microsoft font format required for compatibility Internet Explorer 8 and earlier. These are rarely used nowadays and would not be used unless explicitly required

## Font Types

There are just two: variable and static

### Static Fonts

Static fonts are the older standard but are still widely available. For static fonts, a separate file must be included for every combination of font style and weight. That means if you want weights for Regular, Medium, and Bold (3 weights) and you want both Normal and Italic styles for all three (2 styles), you would need to import 6 files (3 weights \* 2 styles).

For example, the Satoshi font includes all of the following static variants. Each one would need to be explicitly imported to use them:

- Satoshi-Light.woff2
- Satoshi-Light.woff
- Satoshi-LightItalic.woff2
- Satoshi-LightItalic.woff
- Satoshi-Regular.woff2
- Satoshi-Regular.woff
- Satoshi-RegularItalic.woff2
- Satoshi-RegularItalic.woff
- Satoshi-Medium.woff2
- Satoshi-Medium.woff
- Satoshi-MediumItalic.woff2
- Satoshi-MediumItalic.woff
- Satoshi-Bold.woff2
- Satoshi-Bold.woff
- Satoshi-BoldItalic.woff2
- Satoshi-BoldItalic.woff
- Satoshi-Black.woff2
- Satoshi-Black.woff
- Satoshi-BlackItalic.woff2
- Satoshi-BlackItalic.woff

### Variable Fonts

Variable fonts can include multiple font weights and styles in a single file. Thus, you may only need to load a single font file for a variable font.

While variable fonts can include the italic style built in, many websites don't use italics, so an italic version of the font may be available as a separate variable font.

Satoshi provides two files as a variable font:

- Satoshi-Variable.woff2
- Satoshi-VariableItalic.woff2

## Variable Font Compatibility

Variable fonts were introduced in 2016. Roughly 95% of browsers support them including all modern browsers and most mobile browsers. If compatibility is a concern, make sure to include a static fallback font alongside your chosen variable font.

## Note on .woff Variable Fonts

While some fonts like Satoshi have a .woff version of their variable font, there's really no point to including a .woff version of variable fonts since variable fonts came later than .woff2 and thus any browser that supports variable fonts will already support the better choice .woff2 font files.
