import localFont from 'next/font/local';

// Many websites use free-to-use fonts from Google Fonts, but it's also very common that a website may use one proprietary font for branding or other special uses. While these fonts may be provided by a CDN, they may also be local fonts stored on the web server with Next.js. The following gives a few examples of how to include local fonts.

// NOTE: the meaning of "local" font is that you are importing font files you already have on your computer alongside your project. The "src" for a font must be directed at files that already exist. This is different from Google fonts which are loaded from a separate server.

/* VARIABLE FONTS WITH A SINGLE FILE */
// It is recommended to use variable fonts for modern designs because of their versatility and small file size. Variable fonts include multiple font weights in the single file
export const satoshiVariable = localFont({
  src: './fonts/satoshi/Satoshi-variable.woff2',
  variable: '--font-satoshi',
  display: 'swap',
});

/* VARIABLE FONTS WITH MULTIPLE FILES */
// While some variable fonts include italics alongside regular style, Satoshi has separate files for the regular and italic versions of the variable font. If we need italics when using a font like Satoshi (many sites actually don't use italics), we need to add both into the src property using an array
export const satoshiVariableWithItalics = localFont({
  src: [
    {
      path: './fonts/satoshi/Satoshi-Variable.woff2',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-VariableItalic.woff2',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-satoshi',
});

/* STATIC FONTS */
// Variable fonts are great, but many fonts are only available as static fonts. It may also be preferred at times to use static fonts for maximum compatibility with older browsers.
// For static fonts, every combination of font weight and style must be included as a separate file. You only need to import the variants that you intend to use. Some fonts can have more than a dozen options! It doesn't hurt to add all of them during development, though it may be best to remove the unused ones before the website is deployed. Every unnecessary file just slows down page loading times
export const satoshiStatic = localFont({
  src: [
    {
      path: './fonts/satoshi/Satoshi-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Light.woff',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Light.woff2',
      weight: '300',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Light.woff',
      weight: '300',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Regular.woff',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Regular.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Regular.woff',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Medium.woff',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Medium.woff2',
      weight: '500',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Medium.woff',
      weight: '500',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Bold.woff',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Bold.woff2',
      weight: '700',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Bold.woff',
      weight: '700',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Black.woff2',
      weight: '900',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Black.woff',
      weight: '900',
      style: 'normal',
    },
    {
      path: './fonts/satoshi/Satoshi-Black.woff2',
      weight: '900',
      style: 'italic',
    },
    {
      path: './fonts/satoshi/Satoshi-Black.woff',
      weight: '900',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-satoshi',
});

/* USING OUR ADDED FONT */
// The code above only set the fonts up but does not add them to our code to be used. From here, we can add the `variable` property of our newly created object directly to the className of the parent HTML/JSX element where we want to use the font. The most common place to add this class is to the <body> tag since it will then make the font available for the entire website.

// Using the variable font created at the top, the body tag would then look like this
// <body className={satoshiVariable.variable}>...</body>

// If the body tag already has other classes such as 'antialiased', we will need to interpolate our font variable using a template literal
// <body className={`${satoshiVariable.variable} antialiased`}>...</body>
