import { ObjectId } from 'mongodb';
import { connectToDatabase } from '../lib/mongodb';

function formatMeetup(meetup) {
  const { _id, ...meetupData } = meetup;
  return { ...meetupData, id: _id.toString() };
}

export async function getAllMeetups() {
  const database = await connectToDatabase();
  const meetups = await database
    .collection('meetups')
    .find()
    .sort({ _id: -1 })
    .toArray();

  return meetups.map(formatMeetup);
}

export async function getMeetupById(id) {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  const database = await connectToDatabase();
  const meetup = await database
    .collection('meetups')
    .findOne({ _id: new ObjectId(id) });

  return meetup ? formatMeetup(meetup) : null;
}

export async function insertMeetup(meetupData) {
  const database = await connectToDatabase();
  const result = await database.collection('meetups').insertOne(meetupData);

  return result.insertedId.toString();
}