import { MdDelete, MdEdit } from "react-icons/md";
import { Container, Row, Col, Form, Button, ListGroup } from "react-bootstrap";
import { useLayoutContext } from "../context/LayoutContext";


function TodoPage() {
    const { task, setTask, tasks,toggleComplete, handleSubmit, handleDelete, handleEdit, editIndex } =
    useLayoutContext();

   return (
    <div className="content" style={{ marginTop: "12vh" }}>
      <Container style={{ maxWidth: "600px" }}>
        <Row>
          <Col>
            <h2 className="text-center mb-4">📋 To Do List</h2>

            {/* فرم */}
            <Form onSubmit={handleSubmit} className="d-flex">
              <Form.Control
                type="text"
                placeholder="تسک جدید اضافه کن..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <Button type="submit" variant="outline-success" className="ms-2">
                {editIndex !== null ? "ویرایش" : "افزودن"}
              </Button>
            </Form>

            {/* لیست */}
          <ListGroup className="mt-4" style={{ borderRadius: "8px", padding: "5px" }}>
    {tasks.map((t, index) => (
    <ListGroup.Item
      key={index}
      className="d-flex justify-content-between align-items-center"
      style={{
        backgroundColor: t.completed ? "#bab6b6ff" : "#f6f6f6ff",
        color: "#100f0fff",
        marginBottom: "5px",
        border: "none",
        borderRadius: "5px",
      }}
    >
       <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
          {t.text} 
        </span>
      <div>
        <Button
          variant="outline-warning"
          size="sm"
          className="me-2"
          onClick={() => handleEdit(index)}
        >
          <MdEdit />
        </Button>
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => handleDelete(index)}
        >
          <MdDelete />
        </Button>
      </div>
       <div className="d-flex align-items-center">
        <Form.Check
          label="انجام شد؟"
          type="checkbox"
          checked={t.completed}
          onChange={() => toggleComplete(index)}
          className="me-2"/>
      </div>
         </ListGroup.Item>
  ))}
      </ListGroup>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default TodoPage