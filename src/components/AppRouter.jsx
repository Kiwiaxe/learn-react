import React, { useContext } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import Navbar from './UI/Navbar/Navbar';
import About from './pages/About';
import Posts from './pages/Posts';
import Error from './pages/Error';
import PostIdPage from './pages/PostIdPage';
import { publicRoutes, privatRoutes } from '../router';
import { AuthContext } from '../context';
import Loader from './UI/loader/Loader';

const AppRouter = () => {
	const {isAuth, isLoading} = useContext(AuthContext);

	if (isLoading) {
		return <Loader/>
	}


	return isAuth ? (
		<Routes>
			{privatRoutes.map(r => (
				<Route key={r.path} element={<r.element />} path={r.path} />
			))}
			<Route path='*' element={<Navigate to='/posts' replace />} />
		</Routes>
	) : (
		<Routes>
			{publicRoutes.map(r => (
				<Route key={r.path} element={<r.element />} path={r.path} />
			))}
			<Route path='*' element={<Navigate to='/login' replace />} />
		</Routes>
	);
};

export default AppRouter;
