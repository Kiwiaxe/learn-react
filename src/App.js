import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router';
import Posts from './components/pages/Posts';
import './styles/App.css'
import About from './components/pages/About';
import Navbar from './components/UI/Navbar/Navbar';
import Error from './components/pages/Error';
import AppRouter from './components/AppRouter';
import { AuthContext } from './context';

function App() {
	const [isAuth, setIsAuth] = useState(false);
	const [isLoading, setLoading] = useState(true);

	useEffect(() => {
		if(localStorage.getItem('auth')) {
			setIsAuth(true)
		}
		setLoading(false)
	}, [])
	return (
		<AuthContext.Provider value ={{
			isAuth,
			setIsAuth,
			isLoading
		}}>
			<BrowserRouter>
				<Navbar/>
				<AppRouter/>
			</BrowserRouter>
		</AuthContext.Provider>		
	)
}

export default App;