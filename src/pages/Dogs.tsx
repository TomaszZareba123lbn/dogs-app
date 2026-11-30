import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import DogCard from '../components/DogCard';
import { useState } from 'react';

function Dogs() {
    const dogsList: Dog[] = dogs;
    const [search, setSearch] = useState('');
    const [sortOrder, setSortOrder] = useState('default');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    const filteredDogs = dogsList
        .filter((dog) =>
            dog.name.toLowerCase().includes(search.toLowerCase()) &&
            (minPrice === '' || dog.price >= Number(minPrice)) &&
            (maxPrice === '' || dog.price <= Number(maxPrice))
        )
        .sort((a, b) => {
            if (sortOrder === 'asc') return a.price - b.price;
            if (sortOrder === 'desc') return b.price - a.price;
            return 0;
        });

    return (
        <main>
            <h1>Rasy psów</h1>
            <input
            type="text"
            placeholder="Wyszukaj rasę psa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)} />

            <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
            >
                <option value="default">Domyślna kolejność</option>
                <option value="asc">Od najtańszego</option>
                <option value="desc">Od najdroższego</option>
            </select>

            <section>
                {filteredDogs.length > 0 ? (
                    filteredDogs.map((dog) => (
                        <DogCard key={dog.id} dog={dog} />
                ))
            ) : (
                <p>Nie znaleziono rasy psa.</p>
            )}
            </section>
        </main>
    );
}

export default Dogs;
