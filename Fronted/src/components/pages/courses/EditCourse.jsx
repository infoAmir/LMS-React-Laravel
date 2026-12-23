import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import UserSidebar from "../common/UserSidebar";
import { useForm } from "react-hook-form";
import Layout from "../common/Layout";
import { apiURL, token } from "../common/config";
import toast from "react-hot-toast";

const EditCourse = () => {
  const params = useParams();
  const [loading, setloading] = useState(false);

  // console.log("debuging", params);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: async () => {
      await fetch(`${apiURL}/Courses/${params.id}`, {
        method: "GET",
        headers: {
          "content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((result) => {
          // console.log("final result", result);
          if (result.status == 200) {
            // console.log("this is data", result);
            reset({
              title: result.data.title,
              category_id: result.data.categoryID,
              level: result.data.levelID,
              language: result.data.languageID,
              description: result.data.description,
              sell_pricing: result.data.price,
              cross_price: result.data.cross_price,
            });
          } else {
            console.log("Some thing is wrong");
          }
        });
    },
  });

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [level, setLevel] = useState([]);
  const [language, setLanguage] = useState([]);

  const onSubmit = async (data) => {
    setloading(true);
    await fetch(`${apiURL}/Courses/meta-data`, {
      method: "GET",
      headers: {
        "content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {
        setloading(false);
        // console.log(result);
        if (result.status == 200) {
          toast.success(result.message);
          navigate(`/account/courses/edit/${result.data.id}`);
        } else {
          toast.error(result.message);
        }
      });
  };

  const Metadata = async () => {
    await fetch(`${apiURL}/Courses/meta-data`, {
      method: "GET",
      headers: {
        "content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
        if (result.status == 200) {
          console.log(result);
          setCategories(result.category);
          setLevel(result.level);
          setLanguage(result.language);
        } else {
          console.log("Some thing is wrong");
        }
      });
  };

  useEffect(() => {
    Metadata();
  }, []);

  return (
    <Layout>
      <section className="section-4">
        <div className="container pb-5 pt-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/account">Account</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Edit Course
              </li>
            </ol>
          </nav>
          <div className="row">
            <div className="col-md-12 mt-5 mb-3">
              <div className="d-flex justify-content-between">
                <h2 className="h4 mb-0 pb-0">Edit Course</h2>
              </div>
            </div>
            <div className="col-lg-3 account-sidebar">
              <UserSidebar />
            </div>
            <div className="col-lg-9">
              <div className="row">
                <div className="col-md-7">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="card border-0 shadow-lg">
                      <div className="card-body p-4">
                        <h4 className="h5 border-bottom pb-3 mb-3">
                          Course Details
                        </h4>
                        {/* name */}
                        <div className="mb-3">
                          <label className="form-label" htmlFor="title">
                            Title
                          </label>
                          <input
                            type="text"
                            {...register("title", {
                              required: "This field is Required",
                            })}
                            className={`form-control ${errors.title && "is-invalid"}`}
                            placeholder="Course Title"
                          />
                          {errors.title && (
                            <p className="invalid-feedback">
                              {errors.title.message}
                            </p>
                          )}
                        </div>
                        {/* Category */}
                        <div className="mb-3">
                          <label className="form-label" htmlFor="category">
                            Category
                          </label>
                          <select
                            {...register("category_id", {
                              required: "Please select category",
                            })}
                            className={`form-select ${errors.category_id && "is-invalid"}`}
                          >
                            <option value="">Select Category</option>

                            {categories.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                          {errors.category_id && (
                            <p className="invalid-feedback">
                              {errors.category_id.message}
                            </p>
                          )}
                        </div>
                        {/* Level */}
                        <div className="mb-3">
                          <label className="form-label" htmlFor="level">
                            Level
                          </label>
                          <select
                            {...register("level", {
                              required: "Please select level",
                            })}
                            className={`form-select ${errors.level && "is-invalid"}`}
                          >
                            <option value="">Select Level</option>

                            {level.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                          {errors.level && (
                            <p className="invalid-feedback">
                              {errors.level.message}
                            </p>
                          )}
                        </div>
                        {/* Language */}
                        <div className="mb-3">
                          <label className="form-label" htmlFor="language">
                            Language
                          </label>
                          <select
                            {...register("language", {
                              required: "Please select language",
                            })}
                            className={`form-select ${errors.language && "is-invalid"}`}
                          >
                            <option value="">Select Language</option>

                            {language.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                          {errors.language && (
                            <p className="invalid-feedback">
                              {errors.language.message}
                            </p>
                          )}
                        </div>
                        {/* Description */}
                        <div className="mb-3">
                          <label className="form-label" htmlFor="description">
                            Description
                          </label>
                          <textarea
                            {...register("description")}
                            rows={4}
                            className="form-control "
                            id="description"
                          ></textarea>
                        </div>
                        <h4 className="h5 border-bottom pb-3 mb-3">Pricing</h4>
                        {/* Sell Pricing */}
                        <div className="mb-3">
                          <label className="form-label" htmlFor="sell_pricing">
                            Sell Pricing
                          </label>
                          <input
                            type="text"
                            {...register("sell_pricing", {
                              required: "This field is Required",
                            })}
                            className={`form-control ${errors.sell_pricing && "is-invalid"}`}
                            placeholder="Sell Pricing"
                          />
                          {errors.sell_pricing && (
                            <p className="invalid-feedback">
                              {errors.sell_pricing.message}
                            </p>
                          )}
                        </div>
                        {/* Cross Pricing */}
                        <div className="mb-3">
                          <label className="form-label" htmlFor="cross_pricing">
                            Cross Pricing
                          </label>
                          <input
                            type="text"
                            {...register("cross_pricing")}
                            className={`form-control`}
                            placeholder="Cross Pricing"
                          />
                        </div>
                        {/* save Button */}
                        <button
                          disabled={loading}
                          type="submit"
                          className="btn btn-sm btn-primary"
                        >
                          {loading == false ? "Save" : "Please wait ..."}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>

                <div className="col-md-5"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EditCourse;
