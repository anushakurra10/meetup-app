import Card from '../../components/ui/Card';
import Head from 'next/head';
import { getMeetupById } from '../../data/meetups';

function MeetupDetailsPage(props) {
  const { meetup } = props;

  return (
    <>
      <Head>
        <title>{meetup.title} | React Meetups</title>
        <meta name='description' content={meetup.description} />
      </Head>
      <h1>{meetup.title}</h1>
      <Card>
        <div>
          <img
            src={meetup.image}
            alt={meetup.title}
            style={{ width: '100%', objectFit: 'cover' }}
          />
        </div>
        <address>{meetup.address}</address>
        <p>{meetup.description}</p>
      </Card>
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  };
}

export async function getStaticProps(context) {
  const meetup = await getMeetupById(context.params.meetupId);

  if (!meetup) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: { meetup },
    revalidate: 60,
  };
}

export default MeetupDetailsPage;