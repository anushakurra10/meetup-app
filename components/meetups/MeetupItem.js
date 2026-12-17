import Card from '../ui/Card';
import Link from 'next/link';
import classes from './MeetupItem.module.css';

function MeetupItem(props) {
  return (
    <li className={classes.item}>
      <Card>
        <div className={classes.image}>
          <img src={props.image} alt={props.title} />
        </div>
        <div className={classes.content}>
          <h3>{props.title}</h3>
          <address>{props.address}</address>
        </div>
        <div className={classes.actions}>
          <Link href={`/meetups/${props.id}`}>
            <a>Show Details</a>
          </Link>
        </div>
      </Card>
    </li>
  );
}

export default MeetupItem;
