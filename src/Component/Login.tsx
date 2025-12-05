import { zodResolver } from '@hookform/resolvers/zod';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { LoginSchema, UserCredentials } from '../types';
import { useStore } from '../store';

export default function Login() {
    const [, setLocation] = useLocation();
    const { setUser } = useStore();
    const info = useForm<UserCredentials>({
        resolver: zodResolver(LoginSchema),
    });

    const onSubmit = (data: UserCredentials) => {
        setUser({ name: data.name, email: data.email, age: data.age });
        setLocation('/posts');
    };

    return (
        <div>
        <form onSubmit={info.handleSubmit(onSubmit)}>
            <div>
            <label>Nombre</label>
            <input type="text" {...info.register('name', { required: true })} />
            {info.formState.errors.name && (
                <p style={{ color: 'red' }}>{info.formState.errors.name.message}</p>
            )}
            </div>
            <div>
            <label>Email</label>
            <input
                type="email" {...info.register('email', {required: true,
                    pattern: {
                        value: /^[^@]+@[^@]+\.[^@]+$/, //expresión regular
                        message: "formato invalido"
                    }
                })}/>
            {info.formState.errors.email && (
                <p style={{ color: 'red' }}>{info.formState.errors.email.message}</p>
            )}
            </div>
            <div>
            <label>Edad</label>
            <input
                type="number"
                {...info.register('age', { required: true, valueAsNumber: true })}
            />
            {info.formState.errors.age && (
                <p style={{ color: 'red' }}>{info.formState.errors.age.message}</p>
            )}
            </div>
            <div>
            <label>Contraseña</label>
            <input
                type="password"
                {...info.register('password', { required: true })}
            />
            {info.formState.errors.password && (
                <p style={{ color: 'red' }}>{info.formState.errors.password.message}</p>
            )}
            </div>
            <button type="submit">Iniciar Sesión</button>
        </form>
        </div>
    );
}
