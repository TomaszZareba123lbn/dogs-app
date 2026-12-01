
import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import DogCard from '../components/DogCard';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

function Dogs() {
    const dogsList: Dog[] = dogs;
    const [searchParams, setSearchParams] = useSearchParams();

    const [search, setSearch] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    const sortOrder = searchParams.get('sort') || 'default';
    const size = searchParams.get('size') || 'all';

    const handleSizeChange = (value: string) => {
        const params = new URLSearchParams(searchParams);
        params.set('size', value);
        setSearchParams(params);
    };

    const handleSortChange = (value: string) => {
        const params = new URLSearchParams(searchParams);
        params.set('sort', value);
        setSearchParams(params);
    };

    const filteredDogs = dogsList
        .filter((dog) =>
            dog.name.toLowerCase().includes(search.toLowerCase()) &&
            (minPrice === '' || dog.price >= Number(minPrice)) &&
            (maxPrice === '' || dog.price <= Number(maxPrice)) &&
            (
                size === 'all' ||
                (size === 'small' && dog.weight <= 5) ||
                (size === 'medium' && dog.weight > 5 && dog.weight <= 10) ||
                (size === 'large' && dog.weight > 10)
            )
        )
        .sort((a, b) => {
            if (sortOrder === 'asc') {
                return a.price - b.price;
            }

            if (sortOrder === 'desc') {
                return b.price - a.price;
            }

            if (sortOrder === 'name-asc') {
                return a.name.localeCompare(b.name);
            }

            if (sortOrder === 'name-desc') {
                return b.name.localeCompare(a.name);
            }

            return 0;
        });

    return (
        <main className="page-shell">
            <h1 className="page-title">Rasy psów</h1>

            <div className="filters">
                <input
                    type="text"
                    placeholder="Wyszukaj rasę psa..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Cena minimalna"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Cena maksymalna"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                />

                <select
                    value={size}
                    onChange={(e) => handleSizeChange(e.target.value)}
                >
                    <option value="all">Wszystkie wielkości</option>
                    <option value="small">Małe psy</option>
                    <option value="medium">Średnie psy</option>
                    <option value="large">Duże psy</option>
                </select>

                <select
                    value={sortOrder}
                    onChange={(e) => handleSortChange(e.target.value)}
                >
                    <option value="default">Domyślna kolejność</option>
                    <option value="asc">Od najtańszego</option>
                    <option value="desc">Od najdroższego</option>
                    <option value="name-asc">Alfabetycznie A–Z</option>
                    <option value="name-desc">Alfabetycznie Z–A</option>
                </select>
            </div>

            <section className="dogs-grid">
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
