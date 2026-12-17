import { insertMeetup } from '../../data/meetups';

const REQUIRED_FIELDS = ['title', 'image', 'address', 'description'];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  const body = req.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ message: 'Meetup data is required.' });
  }

  const meetupData = {};

  for (const field of REQUIRED_FIELDS) {
    if (typeof body[field] !== 'string' || !body[field].trim()) {
      return res.status(400).json({
        message: `${field} must be a non-empty string.`,
      });
    }

    meetupData[field] = body[field].trim();
  }

  try {
    const imageUrl = new URL(meetupData.image);
    if (imageUrl.protocol !== 'http:' && imageUrl.protocol !== 'https:') {
      return res.status(400).json({ message: 'Image must be an HTTP(S) URL.' });
    }
  } catch {
    return res.status(400).json({ message: 'Image must be a valid URL.' });
  }

  try {
    const id = await insertMeetup(meetupData);
    return res.status(201).json({ id });
  } catch (error) {
    console.error('Failed to insert meetup into MongoDB.', error);
    return res.status(500).json({ message: 'Unable to save the meetup.' });
  }
}
