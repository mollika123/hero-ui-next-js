// import {CircleDollar} from "@gravity-ui/icons";
import { Card, Link } from '@heroui/react';
import React from 'react';

const TasksCard = ({ task }) => {
  console.log(task);
  const { title, description } = task;
  return (
     <Card variant='primary' className="border-2 border-primary">
      {/* <CircleDollar aria-label="Dollar sign icon" className="text-primary size-6" role="img" /> */}
      <Card.Header>
        <Card.Title>
      {title}</Card.Title>
        <Card.Description>
   {description}
        </Card.Description>
      </Card.Header>
      <Card.Footer>
       
      </Card.Footer>
    </Card>
  );
};

export default TasksCard;