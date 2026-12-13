/* THANIIQ - WEBSITE CONFIGURATION */

window.THANI = {

    colors: {
        background: '#0d2b23',
        header: '#f8f8f3',
        accent: '#c5ef50',
        text: '#ffffff',
        mutedText: '#cbd8d2',
        ink: '#102820',
        shape: '#315a2c'
    },

    images: {
        logo: 'assets/logo-light-header.png',
        device: 'assets/device.png'
    },

    glow: {
        enabled: false,
        white: '#ffffff',
        gold: '#ffe29a',
        seconds: 5
    },

    eyebrow: 'For Restaurants & Cafés',

    headline: 'Promote. Display Menus. Take Orders.',

    intro: 'A smart tabletop display that helps restaurants showcase promotions, digital menus, and take table orders — all in one.',

    benefits: [
        ['megaphone', 'Digital Promotions', 'Show offers & events'],
        ['menu', 'Interactive Menu', 'Display your full menu'],
        ['cart', 'Table Ordering', 'Let customers order instantly']
    ],

    features: [
        ['Digital Promotions', 'Showcase offers, events and updates.'],
        ['Interactive Menu', 'Display menu items and prices.'],
        ['Table Ordering', 'Let guests select items from the display.'],
        ['Remote Management', 'Manage content across your devices.']
    ],

    /* ANIMATED SETUP CONFIGURATION */

    setup: {

        autoplay: true,

        loop: true,

        secondsPerStep: 6,

        steps: [

            {
                title: 'Power on',
                headline: ['Power on.', 'Get started.'],
                description: 'Switch on your ThaniIQ tabletop display.'
            },

            {
                title: 'Connect',
                headline: ['Stay', 'connected.'],
                description: 'Connect your display to your restaurant’s Wi-Fi network.'
            },

            {
                title: 'Pair device',
                headline: ['One scan.', 'Perfect sync.'],
                description: 'Open the ThaniIQ app and scan your device QR code.'
            },

            {
                title: 'Go live',
                headline: ['Ready for', 'business.'],
                description: 'Publish your menus, promotions and enable table ordering.'
            }

        ]

    },

    faq: [

        [
            'What is ThaniIQ?',
            'A tabletop display designed for restaurant promotions, menus and ordering.'
        ],

        [
            'How much does it cost?',
            'Each device costs $125 plus $10 per month for software.'
        ]

    ],

    demoUrl: '',

    orderUrl: '',

    /* PRODUCT CONFIGURATION
       All prices are in cents.
    */

    shop: {

        maxQuantity: 99,

        checkoutUrl: '',

        products: [

            /* PRODUCT 01 */

            {
                id: 'thaniiq-01',
                series: '01 / TABLETOP',
                name: 'One-sided',
                description: 'Tabletop digital display',
                image: 'assets/device.png',
                price: 12500,
                originalPrice: 16000,
                monthly: 1000
            },

            /* PRODUCT 02 */

            {
                id: 'thaniiq-02',
                series: '02 / TABLETOP',
                name: 'One-sided',
                description: 'Tabletop digital display',
                image: 'assets/device.png',
                price: 12500,
                originalPrice: 16000,
                monthly: 1000
            }

        ]

    }

};