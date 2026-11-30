import type { Dog } from '../types/Dog';

type DogCardProps = {
  dog: Dog;
};

function DogCard({ dog }: DogCardProps) {
  return (
    <article>
      <h2>{dog.name}</h2>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price} zł</p>
    </article>
  );
}

export default DogCard;
