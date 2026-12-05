const Course = (props) => {
  return (
    <div>
      {props.courses.map(course => {
        return (
          <div key={course.id}>
            <h1>{course.name}</h1>

            <ul>
              {course.parts.map(part => <li key={part.name}>{part.name}</li>)}
            </ul>
            <p>Total of {' '}
              {course.parts.reduce((sum, num) => {
                return sum + num.exercises
              }, 0)} {' '}
              exercises</p>

          </div>

        )
      })}

    </div>
  )
}

export default Course