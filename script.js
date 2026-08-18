document.getElementById('commentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get the comment text
    const commentText = document.getElementById('commentText').value;
    
    // Create a new comment element
    const comment = document.createElement('div');
    comment.className = 'comment';
    comment.innerHTML = `
        <p>${commentText}</p>
        <div class="buttons">
            <span class="approve">Approve</span>
            <span class="delete">Delete</span>
        </div>
    `;
    
    // Add event listeners for approve and delete
    comment.querySelector('.approve').addEventListener('click', function() {
        comment.style.backgroundColor = '#d4edda';
    });
    
    comment.querySelector('.delete').addEventListener('click', function() {
        comment.remove();
    });
    
    // Append the comment to the comments list
    document.getElementById('commentsList').appendChild(comment);
    
    // Clear the comment text
    document.getElementById('commentText').value = '';
});

