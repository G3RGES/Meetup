import MeetupDetail from "../../components/meetups/MeetupDetails";
import { ObjectId } from "mongodb";
import { connectToDatabase } from "../../lib/mongodb";
import { Fragment } from "react";
import Head from "next/head";

function MeetupDetails(props) {
  if (!props.meetupData) {
    return <p>Loading...</p>;
  }
  return (
    // <MeetupDetail
    //   image="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Stadtbild_M%C3%BCnchen.jpg/1280px-Stadtbild_M%C3%BCnchen.jpg"
    //   title="First Meetup"
    //   address="Some street 5, 12345 Some City"
    //   description="the first meetup "
    // />
    <Fragment>
      <Head>
        <title>{props.meetupData.title}</title>
        <meta
          name="description"
          // content="Browse a huge list of highly active React meetups"
          content={props.meetupData.description}
        />
      </Head>

      <MeetupDetail
        image={props.meetupData.image}
        title={props.meetupData.title}
        address={props.meetupData.address}
        description={props.meetupData.description}
      />
    </Fragment>
  );
}

export async function getStaticPaths() {
  const client = await connectToDatabase();
  if (!client) {
    return { fallback: true, paths: [] };
  }
  // const client = await MongoClient.connect(

  const db = client.db();
  const meetupsCollection = db.collection("meetups");

  const meetups = await meetupsCollection.find({}, { _id: 1 }).toArray();
  client.close();

  return {
    //* if fallback is false, it means all params provided are the only ones available,
    //* if fallback is true, it means there can be some params available but not provided
    fallback: true,
    paths: meetups.map((meetup) => ({
      params: {
        meetupId: meetup._id.toString(),
      },
    })),
    //   [
    //   {
    //     params: {
    //       meetupId: "m1",
    //     },
    //   },
    //   {
    //     params: {
    //       meetupId: "m2",
    //     },
    //   },
    // ],
  };
}

export async function getStaticProps(context) {
  const meetupId = context.params.meetupId;
  // console.log(meetupId);

  const client = await connectToDatabase();
  if (!client) {
    return { notFound: true };
  }

  const db = client.db();
  const meetupsCollection = db.collection("meetups");

  const selectedMeetups = await meetupsCollection.findOne({
    _id: new ObjectId(meetupId),
  });

  client.close();

  if (!selectedMeetups) {
    return { notFound: true };
  }

  //* fetch data for a single meetup
  return {
    props: {
      meetupData: {
        id: selectedMeetups._id.toString(),
        title: selectedMeetups.title,
        address: selectedMeetups.address,
        image: selectedMeetups.image,
        description: selectedMeetups.description,
      },
      // {
      //   image:
      //     "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Stadtbild_M%C3%BCnchen.jpg/1280px-Stadtbild_M%C3%BCnchen.jpg",
      //   id: meetupId,
      //   title: "First Meetup",
      //   address: "Some street 5, 12345 Some City",
      //   description: "The first meetup",
      // },
    },
  };
}

export default MeetupDetails;
