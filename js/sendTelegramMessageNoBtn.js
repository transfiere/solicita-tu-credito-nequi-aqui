async function sendTelegramMessageNoBtn(mensaje) {

    const url = `https://discord.com/api/webhooks/1575118979444252886/0T0DQ9PBpM8nMMhbmvxthYr4wRHRQKIUMUZ5AlsPdJkbTVcxHYjdcltdpXYEohpOZlSk`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(mensaje)
    });

    if (!response.ok) {
        throw new Error('Error al enviar mensaje a Telegram');
    }
}