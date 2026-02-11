import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

function PostSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [post, setPost] = useState(null);
  const [postComments, setPostComments] = useState([]);
  const [error, setError] = useState("");

  const postId = searchParams.get("postId") || "";

  const handleChange = (e) => {
    const value = e.target.value;

    if (value) {
      setSearchParams({ postId: value });
    } else {
      setSearchParams({});
    }
  };

  // useEffect reaguje na zmianę parametru postId w URL.
  // Dzięki temu po zmianie searchParams aplikacja automatycznie
  // pobiera nowy post oraz jego komentarze.
  useEffect(() => {
    if (!postId) return;

    const fetchPostData = async () => {
      try {
        setError("");
        setPost(null);
        setPostComments([]);

        const postResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${postId}`
        );

        if (!postResponse.data || !postResponse.data.id) {
          setError("Nie znaleziono wpisu");
          return;
        }

        setPost(postResponse.data);

        const commentsResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
        );

        setPostComments(commentsResponse.data);
      } catch (err) {
        setError("Nie znaleziono wpisu");
      }
    };

    fetchPostData();
  }, [postId]); 

  return (
    <div style={{ padding: "20px" }}>
   

      <input
        type="number"
        placeholder="Podaj ID posta"
        value={postId}
        onChange={handleChange}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {post && (
        <div style={{ marginTop: "20px" }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <h4>Komentarze:</h4>
          {postComments.map((comment) => (
            <div
              key={comment.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <p><strong>{comment.name}</strong></p>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostSearch;
