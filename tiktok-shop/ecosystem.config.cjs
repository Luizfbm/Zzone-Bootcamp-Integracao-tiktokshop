module.exports = {
    apps: [
        {
            name: 'tiktok-shop-api',
            script: 'mockapinova.py',
            interpreter: 'python3',
            autorestart: true,
            watch: false
        },
        {
            name: 'tiktok-shop-bot',
            script: 'bot_integracao.py',
            interpreter: 'python3',
            autorestart: true,
            watch: false
        }
    ]
};
