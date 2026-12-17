
import Head from 'next/head';
import MeetupList from '../components/meetups/MeetupList';
import { getAllMeetups } from '../data/meetups';

function HomePage(props) {
  return (
    <>
      <Head>
        <title>React Meetups</title>
        <meta
          name='description'
          content='Discover and join interesting meetups in your area.'
        />
      </Head>
      <h1>All Meetups</h1>
      <MeetupList meetups={props.meetups} />
    </>
  );
}

export async function getServerSideProps() {
  const meetups = await getAllMeetups();

  return {
    props: {
      meetups,
    },
  };
}

export default HomePage;