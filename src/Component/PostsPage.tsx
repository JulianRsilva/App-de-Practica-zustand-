import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { PostSchema, Post } from '../types';
import { useStore } from '../store';

export default function PostsPage() {
    const { posts, addPost, deletePost } = useStore();
    const info = useForm<Post>({
        resolver: zodResolver(PostSchema),
    });

    const onSubmit = (data: Post) => {
        addPost(data);
        info.reset();
    };

    const onDelete = (id: number) => {
        deletePost(id);
    };

    return (
        <div>
        <form onSubmit={info.handleSubmit(onSubmit)}>
            <div>
            <label>ID</label>
            <input
                type="number"
                {...info.register('id', { required: true, valueAsNumber: true })}
            />
            {info.formState.errors.id && (
                <p style={{ color: 'red' }}>{info.formState.errors.id?.message}</p>
            )}
            </div>
            <div>
            <label>Texto</label>
            <input type="text" {...info.register('text', { required: true })} />
            {info.formState.errors.text && (
                <p style={{ color: 'red' }}>{info.formState.errors.text?.message}</p>
            )}
            </div>
            <div>
            <label>Autor</label>
            <input type="text" {...info.register('author', { required: true })} />
            {info.formState.errors.author && (
                <p style={{ color: 'red' }}>{info.formState.errors.author?.message}</p>
            )}
            </div>
            <div>
            <label>Fecha</label>
            <input type="text" {...info.register('date', { required: true })} />
            {info.formState.errors.date && (
                <p style={{ color: 'red' }}>{info.formState.errors.date?.message}</p>
            )}
            </div>
            <div>
            <label>País</label>
            <input type="text" {...info.register('country', { required: true })} />
            {info.formState.errors.country && (
                <p style={{ color: 'red' }}>{info.formState.errors.country?.message}</p>
            )}
            </div>
            <div>
            <label>Ciudad</label>
            <input type="text" {...info.register('city', { required: true })} />
            {info.formState.errors.city && (
                <p style={{ color: 'red' }}>{info.formState.errors.city?.message}</p>
            )}
            </div>
            <button type="submit">Postear</button>
        </form>

        <h2>Posts guardados</h2>
        <ul>
            {posts.map((post) => (
            <li key={post.id} style={{ marginBottom: '1rem' }}>
                <div><strong>ID:</strong> {post.id}</div>
                <div><strong>Autor:</strong> {post.author}</div>
                <div><strong>Ciudad:</strong> {post.city}</div>
                <div><strong>País:</strong> {post.country}</div>
                <div><strong>Textos:</strong> {post.text}</div>
                <div><strong>Fecha:</strong> {post.date}</div>
                <br />
                <button onClick={() => onDelete(post.id)}>Eliminar</button>
            </li>
            ))}
        </ul>
        </div>
    );
}
