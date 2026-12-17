export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, message: 'Method not allowed' });
    }

    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ success: false, message: 'IMGBB_API_KEY belum diset di Vercel' });
    }

    try {
        const { image } = req.body || {};
        if (!image) {
            return res.status(400).json({ success: false, message: 'Data gambar kosong' });
        }

        const formData = new URLSearchParams();
        formData.append('key', apiKey);
        formData.append('image', image);
        formData.append('name', 'ssrp-image');

        const response = await fetch('https://api.imgbb.com/1/upload', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formData.toString()
        });

        const result = await response.json();
        return res.status(response.status).json(result);
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
