import About from '../components/pages/About';
import Posts from '../components/pages/Posts';
import PostIdPage from '../components/pages/PostIdPage';
import Login from '../components/pages/Login';


export const privatRoutes = [
	{path: '/about', element: About},
	{path: '/posts', element: Posts},
	{path: '/posts/:id', element: PostIdPage},
];

export const publicRoutes = [
	{path: '/login', element: Login}
]