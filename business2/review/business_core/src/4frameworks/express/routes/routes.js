const express = require('express');
const router = express.Router();
const controller = require('../../../3adapters/commonImports.js');

// مسیرها
router.get('/business', (req, res) => controller.getOneBusiness(req, res));                   //DONE
router.get('/businesses-list', (req, res) => controller.getBusinessesList(req, res));         //DONE - multi table

router.get('/categories', (req, res) => controller.getCategories(req, res));                  //DONE 
router.get('/cities', (req, res) => controller.getCities(req, res));                          //DONE 

router.post('/new-business', (req, res) => controller.createBusiness(req, res));              //DONE
router.put('/change-business-info', (req, res) => controller.changeBusinessInfo(req, res));   //DONE

// business-core/categories

// Swagger API documentation
// ------------------------------------------------------------------------- /business-core/new-business
/**
 * @swagger
 * /business-core/new-business:
 *   post:
 *     tags:
 *       - Business Core APIs
 *     summary: ثبت بیزینس جدید
 *     description: این اندپوینت یک بیزینس جدید ایجاد می کند.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               business_name:
 *                 type: string
 *               business_owner:
 *                 type: string
 *               business_address:
 *                 type: string
 *               descriptions:
 *                 type: string
 *               business_phone_contact:
 *                 type: string
 *               business_instagram:
 *                 type: string
 *               business_x:
 *                 type: string
 *               city_id:
 *                 type: integer
 *               categories:
 *                 type: array
 *                 items:
 *                   type: integer
 *     responses:
 *       200:
 *         description: ثبت بیزینس جدید موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /business-core/change-business-info
/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /business-core/change-business-info:
 *   put:
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Business Core APIs
 *     summary: تغییر اطلاعات یک بیزینس
 *     description: این اندپوینت اطلاعات یک بیزینس را تغییر می دهد.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               business_id:
 *                 type: integer
 *               business_name:
 *                 type: string
 *               business_owner:
 *                 type: string
 *               business_address:
 *                 type: string
 *               descriptions:
 *                 type: string
 *               business_phone_contact:
 *                 type: string
 *               business_instagram:
 *                 type: string
 *               business_x:
 *                 type: string
 *               city_id:
 *                 type: integer
 *               categories:
 *                 type: array
 *                 items:
 *                   type: integer
 *     responses:
 *       200:
 *         description: تغییر اطلاعات بیزینس موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /business-core/business
/**
 * @swagger
 * /business-core/business:
 *   get:
 *     tags:
 *       - Business Core APIs
 *     summary: دریافت اطلاعات یک بیزینس
 *     description: این اندپوینت اطلاعات یک بیزینس را دریافت می کند.
 *     parameters:
 *       - in: query
 *         name: business_id
 *         schema:
 *           type: integer
 *         description: شناسه بیزینس
 *     responses:
 *       200:
 *         description: دریافت اطلاعات یک بیزینس، موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: object
 *                   properties:
 *                     business_id:
 *                       type: integer
 *                     business_name:
 *                       type: string
 *                     business_city:
 *                       type: string
 *                     business_owner:
 *                       type: string
 *                     business_address:
 *                       type: string
 *                     business_descriptions:
 *                       type: string
 *                     business_phone_contact:
 *                       type: string
 *                     business_instagram:
 *                       type: string
 *                     business_x:
 *                       type: string
 *                     business_categories:
 *                       type: array
 *                       items:
 *                         type: string
 *                     business_stats:
 *                       type: object
 *                       properties:
 *                         business_id:
 *                           type: integer
 *                         count_view:
 *                           type: integer
 *                         count_comments:
 *                           type: integer
 *                         count_save:
 *                           type: integer
 *                         count_all_rates:
 *                           type: integer
 *                         avg_rate:
 *                           type: string
 *                         count_rate_1:
 *                           type: integer
 *                         count_rate_2:
 *                           type: integer
 *                         count_rate_3:
 *                           type: integer
 *                         count_rate_4:
 *                           type: integer
 *                         count_rate_5:
 *                           type: integer
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /business-core/businesses-list
/**
 * @swagger
 * /business-core/businesses-list:
 *   get:
 *     tags:
 *       - Business Core APIs
 *     summary: دریافت اطلاعات یک لیست از بیزینس ها
 *     description: این اندپوینت اطلاعات یک لیست از بیزینس ها را دریافت می کند.
 *     parameters:
 *       - in: query
 *         name: categories
 *         schema:
 *           type: string
 *         description: لیست category_id ها، جداشده با کاما (مثل 1,2,3)
 *       - in: query
 *         name: cities
 *         schema:
 *           type: string
 *         description: لیست city_id ها، جداشده با کاما
 *       - in: query
 *         name: business_name
 *         schema:
 *           type: string
 *         description: بخشی از نام بیزینس برای جستجو
 *       - in: query
 *         name: sort_by
 *         schema:
 *           type: string
 *           enum: [most_view, lowest_view, most_comment, lowest_comment, most_avg_rate, lowest_avg_rate]
 *         description: معیار مرتب سازی لیست
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *         description: شماره صفحه (شروع از 1)
 *     responses:
 *       200:
 *         description: دریافت لیست بیزینس ها موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       business_id:
 *                         type: integer
 *                       business_name:
 *                         type: string
 *                       business_owner:
 *                         type: string
 *                       business_city:
 *                         type: string
 *                       business_categories:
 *                         type: array
 *                         items:
 *                           type: string
 *                       business_views:
 *                         type: integer
 *                       business_comments:
 *                         type: integer
 *                       business_avg_rate:
 *                         type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /business-core/categories
/**
 * @swagger
 * /business-core/categories:
 *   get:
 *     tags:
 *       - Business Core APIs
 *     summary: دریافت لیست کتگوری ها
 *     description: این اندپوینت لیست کتگوری ها را دریافت می کند.
 *     responses:
 *       200:
 *         description: دریافت لیست کتگوری ها موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       category_id:
 *                         type: integer
 *                       category_name:
 *                         type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
// ------------------------------------------------------------------------- /business-core/cities
/**
 * @swagger
 * /business-core/cities:
 *   get:
 *     tags:
 *       - Business Core APIs
 *     summary: دریافت لیست شهر ها
 *     description: این اندپوینت لیست شهر ها را دریافت می کند.
 *     responses:
 *       200:
 *         description: دریافت لیست شهر ها موفق
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       city_id:
 *                         type: integer
 *                       city_name:
 *                         type: string
 *       400:
 *         description: درخواست نادرست
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: خطای سرور
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   type: boolean
 *                 message:
 *                   type: string
 */



module.exports = router;