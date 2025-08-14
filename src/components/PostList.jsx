import React from "react";
import PostItem from './PostItem';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { useRef } from 'react';

const PostList = ({posts, title, remove}) => {
	const nodeRefs = useRef({});
	if (!posts.length) {
		return (
			<h1 style={{textAlign: 'center'}}>
				Посты не найдены!
			</h1>
		)
	}
	return (
		<div>
			<h1 style={{ textAlign: 'center' }}>{title}</h1>
			<TransitionGroup>
				{posts.map((post, index) => {
				if (!nodeRefs.current[post.id]) {
						nodeRefs.current[post.id] = React.createRef()
					}
					return (<CSSTransition
						key={post.id}
						nodeRef={nodeRefs.current[post.id]}
						timeout={500}
						classNames="post"
					>
						<PostItem ref={nodeRefs.current[post.id]} remove={remove} number={index + 1} post={post}/>
					</CSSTransition>)	
				})}
				</TransitionGroup>
		</div>

	);
};

export default PostList;