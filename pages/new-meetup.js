import { useRouter } from 'next/router';
import Head from 'next/head';
import NewMeetupForm from '../components/meetups/NewMeetupForm';

function NewMeetupPage() {
  const router = useRouter();

  async function addMeetupHandler(meetupData) {
    const response = await fetch('/api/new-meetup', {
      method: 'POST',
      body: JSON.stringify(meetupData),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.message || 'Unable to save the meetup.');
    }

    await router.push(`/`);
  }

  return (
    <>
      <Head>
        <title>Add a Meetup | React Meetups</title>
        <meta
          name='description'
          content='Create and share a meetup with the React Meetups community.'
        />
      </Head>
      <h1>Add a New Meetup</h1>
      <NewMeetupForm onAddMeetup={addMeetupHandler} />
    </>
  );
}

export default NewMeetupPage;
