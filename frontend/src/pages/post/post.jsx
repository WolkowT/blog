import { useEffect, useLayoutEffect, useState } from 'react'
import { useMatch, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { PostContent, PostForm, Comments } from './components'
import { Error, PrivatContent } from '../../components'
import { loadPostAsync, RESET_POST_DATA } from '../../actions'
import { selectPost } from '../../selectors'
import styled from 'styled-components'
import { ROLE } from '../../constatns'

const PostContainer = ({ className }) => {
	const [error, setError] = useState(null)
	const [isLoading, setIsLoading] = useState(true)
	const dispatch = useDispatch()
	const params = useParams()
	const isEditing = !!useMatch('/post/:id/edit')
	const isCreating = !!useMatch('/post')
	const post = useSelector(selectPost)

	useLayoutEffect(() => {
		dispatch(RESET_POST_DATA)
	}, [dispatch, isCreating])

	useEffect(() => {
		if (isCreating) {
			setIsLoading(false)
			return
		}
		dispatch(loadPostAsync(params.id)).then((postData) => {
			setError(postData.error)
			setIsLoading(false)
		})
	}, [dispatch, params.id, isCreating])

	if (isLoading) {
		return null
	}

	const SpecificPostPage =
		isCreating || isEditing ? (
			<PrivatContent access={[ROLE.ADMIN]} serverError={error}>
				<div className={className}>
					<PostForm post={post} />
				</div>
			</PrivatContent>
		) : (
			<div className={className}>
				<PostContent post={post} />
				<Comments comments={post.comments} postId={post.id} />
			</div>
		)

	return error ? <Error error={error} /> : SpecificPostPage
}

export const Post = styled(PostContainer)`
	margin: 40px 0px;
	padding: 0px 80px;
`
