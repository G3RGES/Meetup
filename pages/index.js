import Head from "next/head";
import MeetupList from "./../components/meetups/MeetupList";
import { connectToDatabase } from "../lib/mongodb";
import { Fragment } from "react";


function HomePage(props) {
  return (
    <Fragment>
      <Head>
        <title>React Meetups</title>
        <meta
          name="description"
          content="Browse a huge list of highly active React meetups"
        />
      </Head>
      <MeetupList meetups={props.meetups} />
    </Fragment>
  );
}

//* this function runs on the server side not on the client side
// export async function getServerSideProps(context) {
//   const req = context.req;
//   const res = context.res;

//   //* fetch data from API
//   return {
//     props: {
//       meetups: DUMMY_MEETUPS,
//     },
//     //* no need to revalidate the server side
//   };
// }

export async function getStaticProps() {
  //* fetch data from API

  const client = await connectToDatabase();
  if (!client) {
    return { props: { meetups: [] }, revalidate: 10 };
  }

  const db = client.db();
  const meetupsCollection = db.collection("meetups");

  const meetups = await meetupsCollection.find().toArray();
  client.close();

  return {
    props: {
      // meetups: DUMMY_MEETUPS,
      meetups: meetups.map((meetup) => ({
        title: meetup.title,
        address: meetup.address,
        image: meetup.image,
        // description: meetup.description,
        id: meetup._id.toString(),
      })),
    },
    //* how many seconds to wait before regenerating for any new data
    //* if the data changes every hour, it would be better to set it to 3600,
    //* but if it changes every second, it would be better to set it to 1
    revalidate: 10,
  };
}

export default HomePage;
