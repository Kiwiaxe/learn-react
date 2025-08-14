import React, { forwardRef } from 'react';
import MyButton from './UI/button/MyButton';
import { useNavigate } from 'react-router';

const PostItem = forwardRef((props, ref) => {

	const router = useNavigate();
	return (
		<div ref={ref} className='post'>
			<div className='post__content'>
				<strong>
					{props.post.id}. {props.post.title}
				</strong>
				<div>{props.post.body}</div>
			</div>
			<div className='post__btns'>
				<MyButton onClick={() => router(`/posts/${props.post.id}`)}>open</MyButton>
			</div>
			<div className='post__btns'>
				<MyButton onClick={() => props.remove(props.post)}>delete</MyButton>
			</div>
		</div>
	);
});

export default PostItem;