import Card from './Card.jsx'
export default function Main(props) {
  const { data } = props;
  return (
    <div>
      {data.map((item) => (
        <Card 
        key={item.id} 
        title={item.title} 
        description={item.description} />
      ))}
    </div>
  );
}
